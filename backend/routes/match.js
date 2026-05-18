const express = require('express');
const router = express.Router();
const fetch = require('node-fetch'); // Make sure we use node-fetch or native fetch depending on Node version
const Candidate = require('../models/Candidate');

// Basic Matching Logic
function matchCandidates(candidates, job) {
  return candidates.map(candidate => {
    const matchedSkills = candidate.skills.filter(skill =>
      job.requiredSkills.map(s => s.toLowerCase()).includes(skill.toLowerCase())
    );
    const score = job.requiredSkills.length > 0 ? (matchedSkills.length / job.requiredSkills.length) : 0;
    
    return {
      ...candidate.toObject(),
      matchScore: Math.round(score * 100),
      matchedSkills
    };
  }).sort((a, b) => b.matchScore - a.matchScore);
}

// 3. Shortlist Candidates (Basic Logic)
// POST /api/match
router.post('/', async (req, res) => {
  try {
    const { requiredSkills, minExperience } = req.body;
    
    // Convert requiredSkills to an array if it's a string
    let parsedSkills = requiredSkills;
    if (typeof requiredSkills === 'string') {
        parsedSkills = requiredSkills.split(',').map(s => s.trim());
    }

    // Filter by minExperience if provided
    let query = {};
    if (minExperience) {
        query.experience = { $gte: Number(minExperience) };
    }
    
    const candidates = await Candidate.find(query);
    const rankedCandidates = matchCandidates(candidates, { requiredSkills: parsedSkills || [], minExperience });
    res.json(rankedCandidates);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. AI-Based Candidate Suggestion
// POST /api/ai/shortlist
router.post('/ai/shortlist', async (req, res) => {
  try {
    const { requiredSkills, minExperience } = req.body;
    
    let parsedSkills = requiredSkills;
    if (typeof requiredSkills === 'string') {
        parsedSkills = requiredSkills.split(',').map(s => s.trim());
    }

    const candidates = await Candidate.find();
    
    // Fallback if no OPENROUTER_API_KEY is available
    if (!process.env.OPENROUTER_API_KEY || process.env.OPENROUTER_API_KEY === 'YOUR_API_KEY') {
        const rankedCandidates = matchCandidates(candidates, { requiredSkills: parsedSkills || [] });
        // Add fake AI explanation for demo purposes
        const dummyResult = rankedCandidates.map(c => ({
            ...c,
            aiExplanation: `Based on standard matching, ${c.name} has a ${c.matchScore}% skill match. (OpenRouter API Key not configured)`
        }));
        return res.json(dummyResult);
    }

    const candidateListText = candidates.map((c, i) => 
        `${i + 1}. ${c.name} - ${c.skills.join(', ')} - ${c.experience} years`
    ).join('\n');

    const prompt = `
    Job requires: ${parsedSkills.join(', ')} (${minExperience}+ years experience)
    
    Candidates:
    ${candidateListText}
    
    Rank candidates and explain why. Output your response as a valid JSON array of objects.
    Each object must have "name" (string), "rank" (number), and "aiExplanation" (string).
    Do not use markdown blocks, just raw JSON.
    `;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: "openai/gpt-4o-mini", 
            messages: [{ role: "user", content: prompt }]
        })
    });

    const aiData = await response.json();
    if (!aiData.choices || !aiData.choices[0] || !aiData.choices[0].message) {
        throw new Error("Invalid response from OpenRouter API: " + JSON.stringify(aiData));
    }
    
    let aiText = aiData.choices[0].message.content.trim();
    
    // Clean up potential markdown from the response
    if (aiText.startsWith('\`\`\`json')) {
        aiText = aiText.replace(/^\`\`\`json/, '').replace(/\`\`\`$/, '').trim();
    } else if (aiText.startsWith('\`\`\`')) {
        aiText = aiText.replace(/^\`\`\`/, '').replace(/\`\`\`$/, '').trim();
    }

    let aiRankings;
    try {
        aiRankings = JSON.parse(aiText);
    } catch (e) {
        throw new Error("Failed to parse AI response as JSON: " + aiText);
    }

    // Merge AI result with basic candidate info
    const finalResult = candidates.map((c, i) => {
        const aiInfo = aiRankings.find(r => r.name.toLowerCase() === c.name.toLowerCase()) || {};
        const basicMatch = matchCandidates([c], { requiredSkills: parsedSkills || [] })[0];
        
        return {
            ...basicMatch,
            aiExplanation: aiInfo.aiExplanation || aiInfo.explanation || "No specific AI explanation provided.",
            aiRank: aiInfo.rank || 999
        };
    }).sort((a, b) => a.aiRank - b.aiRank);

    res.json(finalResult);

  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
