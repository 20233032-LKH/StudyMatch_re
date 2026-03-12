const lectureDatabase = [
  { name: "현우진", tags: { method: 35, probSolv: 75, density: 95, cogLoad: 98, style: 25, planType: 92, material: 98 } },
  { name: "김성은", tags: { method: 95, probSolv: 20, density: 15, cogLoad: 10, style: 65, planType: 98, material: 70 } },
  { name: "김기현", tags: { method: 85, probSolv: 82, density: 40, cogLoad: 60, style: 98, planType: 95, material: 45 } },
  { name: "오르새", tags: { method: 92, probSolv: 88, density: 65, cogLoad: 75, style: 80, planType: 60, material: 55 } },
  { name: "이미지", tags: { method: 88, probSolv: 60, density: 30, cogLoad: 35, style: 100, planType: 100, material: 40 } },
  { name: "한석원", tags: { method: 100, probSolv: 100, density: 55, cogLoad: 98, style: 100, planType: 85, material: 10 } },
  { name: "정병호", tags: { method: 98, probSolv: 98, density: 75, cogLoad: 98, style: 95, planType: 40, material: 45 } },
  { name: "정승제", tags: { method: 98, probSolv: 55, density: 95, cogLoad: 35, style: 5, planType: 98, material: 40 } },
  { name: "강윤구", tags: { method: 95, probSolv: 100, density: 60, cogLoad: 85, style: 92, planType: 15, material: 95 } }
];

const GEMINI_API_KEY = "AIzaSyAtsTou7GO-w25yhTd9zj0svj_ei7BCn2o";
const BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";

async function getGeminiRecommendation(prompt) {
    try {
        const response = await fetch(`${BASE_URL}?key=${GEMINI_API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        });

        const data = await response.json();
        
        if (data.candidates && data.candidates[0].content) {
            return data.candidates[0].content.parts[0].text;
        } else {
            throw new Error("API 응답 구조가 올바르지 않습니다.");
        }
    } catch (error) {
        console.error("Gemini API 호출 오류:", error);
        return null;
    }
}
function runStudyMatch() {
  const getVal = (name) => {
    const el = document.querySelector(`input[name="${name}"]:checked`);
    const val = el ? parseInt(el.value) : 3;
    return (val - 1) * 25 + 0.01; 
  };

  const userVector = {
    method: getVal('q1'),
    probSolv: getVal('q2'),
    density: getVal('q3'),
    cogLoad: (getVal('q4') + getVal('q8')) / 2,
    style: getVal('q5'),
    planType: getVal('q6'),
    material: getVal('q7')
  };

  const engine = new MatchEngine(userVector);
  const results = engine.getBestMatches().slice(0, 3);

  const display = document.getElementById('result-display');
  display.style.display = 'block';
  display.innerHTML = '<h2 style="text-align:center;">매칭 분석 결과</h2>';
  display.innerHTML += results.map((res, i) => `
    <div class="result-card" style="border-left: 8px solid ${i === 0 ? '#007bff' : '#ccc'}; opacity: ${1 - (i * 0.2)}">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <h4 style="margin:0;">TOP ${i+1} : ${res.name} 강사</h4>
        <span style="font-size:1.8em; font-weight:900; color:${i === 0 ? '#007bff' : '#666'}">${res.score}%</span>
      </div>
      <div style="width:100%; height:12px; background:#eee; border-radius:6px; margin-top:15px; overflow:hidden;">
        <div style="width:${res.score}%; height:100%; background:${i === 0 ? 'linear-gradient(90deg, #00c6ff, #007bff)' : '#bbb'}; transition: width 1.2s ease-out;"></div>
      </div>
    </div>
  `).join('');
}