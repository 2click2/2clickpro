import './style.css';

const data = {
  상대: [
    ['보호자', '가족에게 설명하는 말'], ['선생님', '예의를 갖춘 전달'], ['친구', '가볍고 자연스럽게'], ['단체 채팅방', '개인 사정은 짧게'], ['스터디원', '대안을 함께 제시'], ['과외 선생님', '일정 조율 중심'], ['모임 사람', '다음 약속까지 배려'], ['이미 한 번 물어본 사람', '반복을 의식한 말']
  ],
  상황: [
    ['컨디션 저하', '몸과 집중력이 무거운 날'], ['수면 부족', '잠을 거의 못 잔 날'], ['집안 일정', '갑작스러운 가족 일정'], ['학교 일정', '학교에서 처리할 일이 생김'], ['과제 마무리', '할 일을 정리할 시간이 필요함'], ['이동 문제', '출발과 이동이 꼬인 날'], ['날씨와 이동', '비·추위·먼지로 움직이기 어려움'], ['일정 겹침', '다른 약속이나 수업과 충돌'], ['스트레스', '최근 일정이 너무 많음'], ['회복 필요', '오늘 하루는 쉬고 싶은 날'], ['시간 착각', '일정을 잘못 확인함'], ['갑작스러운 연락', '집에서 바로 처리할 일이 생김']
  ],
  시점: [
    ['시작 전 미리', '아직 시간이 있을 때'], ['시작 10분 전', '급하게 연락하는 상황'], ['이미 늦은 상황', '지금 가면 너무 늦을 때'], ['당일 사후', '연락을 놓친 다음'], ['내일을 위한 연락', '하루 전에 미리'], ['이번 주 한 번', '반복 없이 조정하고 싶을 때']
  ],
  톤: [
    ['담백하게', '짧고 평온한 말'], ['논리적으로', '이유와 다음 행동을 함께'], ['진지하게', '가볍지 않게'], ['자연스럽게', '평소 말투처럼'], ['책임감 있게', '놓친 부분을 챙기는 방식'], ['뻔뻔하게', '건조한 자신감으로'], ['최소 설명', '꼬리 질문을 줄이는 방식'], ['솔직하게', '쉬고 싶은 마음까지 인정']
  ]
};

const templates = {
  '담백하게': [
    ['기본 제안', '오늘은 {상황} 때문에 학원은 하루 쉬려고 해. 다음 수업에는 갈게.', '무난한 편', '낮음'],
    ['짧게', '오늘은 개인 사정으로 쉬어야 할 것 같아. 다음에 보자.', '간결한 편', '중간'],
    ['정리된 버전', '오늘은 {상황}이라 무리해서 가기보다 하루 쉬려고 해.', '자연스러운 편', '낮음']
  ],
  '논리적으로': [
    ['효율 우선', '오늘은 {상황}이라 수업에 가도 집중하기 어려울 것 같아. 오늘은 쉬고 놓친 내용은 따로 확인할게.', '설득력 높은 편', '중간'],
    ['대안 제시', '오늘은 참석이 어려워서 쉬려고 해. 대신 다음 수업 전에 오늘 진도를 확인해둘게.', '책임감 있는 편', '낮음'],
    ['일정 조율', '{상황}과 일정이 겹쳐 오늘은 이동이 어렵습니다. 가능한 보충 방법을 확인하겠습니다.', '공식적인 편', '낮음']
  ],
  '진지하게': [
    ['상태 전달', '최근 일정이 겹쳐서 오늘은 컨디션을 회복할 시간이 필요할 것 같아. 하루만 쉬고 내일 다시 정리할게.', '진정성 높은 편', '낮음'],
    ['신중한 버전', '가볍게 결정한 건 아닌데, 오늘은 무리해서 가는 것보다 쉬는 편이 나을 것 같아.', '차분한 편', '중간'],
    ['사과 포함', '갑자기 말씀드려 죄송해요. {상황}으로 오늘 참석이 어려울 것 같습니다.', '예의 바른 편', '낮음']
  ],
  '자연스럽게': [
    ['카톡처럼', '오늘 좀 {상황}이라 학원은 못 갈 것 같아. 다음 수업엔 갈게.', '평소 말투', '낮음'],
    ['친구에게', '미안한데 오늘은 {상황}이라 쉬어야 할 것 같아. 다음에 같이 가자.', '편안한 편', '낮음'],
    ['한 호흡', '오늘만 좀 쉬고 싶어서 그래. 내일은 괜찮을 것 같아.', '솔직한 편', '중간']
  ],
  '책임감 있게': [
    ['다음 행동 포함', '오늘은 {상황}으로 참석이 어렵습니다. 빠진 내용은 확인해서 다음 수업 전에 따라가겠습니다.', '책임감 높은 편', '낮음'],
    ['보충 약속', '오늘은 쉬고, 가능한 보충 일정은 제가 확인해서 다시 말씀드릴게요.', '신뢰감 있는 편', '낮음'],
    ['반복 방지', '이번 한 번만 조정하고 다음 수업부터는 빠지지 않도록 할게.', '다짐이 있는 편', '중간']
  ],
  '뻔뻔하게': [
    ['건조한 선언', '오늘은 출석보다 회복이 더 중요하다고 판단했습니다. 내일 정상화하겠습니다.', '인상적인 편', '높음'],
    ['공식 발표', '금일은 학습 효율이 나오지 않을 것으로 보여 휴식하겠습니다.', '웃긴 편', '높음'],
    ['협상형', '오늘은 쉬고 대신 다음 수업에서 두 배로 집중하는 걸로 하겠습니다.', '위험하지만 명확', '높음']
  ],
  '최소 설명': [
    ['한 줄', '오늘은 개인 사정으로 참석이 어려워. 다음에 갈게.', '가장 짧은 편', '중간'],
    ['정보 최소화', '오늘은 쉬어야 할 것 같아. 자세한 건 나중에 설명할게.', '질문 유발 가능', '높음'],
    ['결론 먼저', '오늘은 못 갈 것 같아. 갑자기 일정이 생겼어.', '빠른 전달', '중간']
  ],
  '솔직하게': [
    ['마음 인정', '큰일이 있는 건 아니지만 오늘은 너무 지쳐서 하루 쉬고 싶어.', '솔직한 편', '중간'],
    ['회복 선언', '오늘은 그냥 무리하지 않고 쉬고 싶어. 대신 놓친 건 내가 확인할게.', '진정성 높은 편', '낮음'],
    ['선 긋기', '오늘은 갈 마음의 여유가 없어서 쉬려고 해. 내일 다시 생각해볼게.', '직접적인 편', '중간']
  ]
};

const reactions = [
  ['많이 힘들어?', '심한 건 아니지만 오늘은 쉬는 게 좋을 것 같아. 계속 안 좋으면 상태를 다시 볼게.'],
  ['그럼 내일은 갈 수 있어?', '내일은 정상적으로 갈 수 있도록 오늘은 무리하지 않고 쉬어둘게.'],
  ['왜 미리 말 안 했어?', '정리해서 말하려다가 늦어졌어. 다음부터는 결정하는 대로 바로 연락할게.'],
  ['오늘 꼭 빠져야 해?', '가도 집중하기 어려울 것 같아서 오늘 하루만 쉬는 게 낫다고 생각했어.'],
  ['보충은 언제 할 거야?', '가능한 시간을 확인해서 다음 연락 때 같이 말할게.'],
  ['그냥 가기 싫은 거 아니야?', '쉬고 싶은 마음도 있지만, 오늘은 실제로 집중하기 어려운 상태라서 쉬려는 거야.'],
  ['이번이 몇 번째야?', '최근에 자주 빠진 건 알아. 그래서 이번엔 다음 수업부터는 챙기겠다고 같이 말하는 거야.'],
  ['조금 늦게라도 갈 수 없어?', '지금 출발하면 너무 늦을 것 같아서 오늘은 쉬고 다음 수업을 준비할게.'],
  ['집에서 뭐 할 건데?', '오늘은 쉬면서 컨디션을 회복하고, 놓친 내용만 간단히 확인할게.'],
  ['선생님한테는 말했어?', '응, 지금 바로 전달하려고 해. 다음 일정도 같이 확인할게.']
];

const state = {screen:'intro', index:0, choices:{}, results:[]};
const app = document.querySelector('#app');
const keys = ['상대','상황','시점','톤'];
const labels = {상대:'누구에게 말할까요?',상황:'오늘의 상황은 무엇인가요?',시점:'언제 말하는 상황인가요?',톤:'어떤 방식이 좋을까요?'};

function header(){return `<header class="topbar"><div class="mark"><span class="cursor"></span><span>DOUBLECLICK</span></div><div class="stepcount">${state.screen==='question'?String(state.index+1).padStart(2,'0')+' / 04':''}</div></header><div class="scanline"></div>`}
function render(){
  let body='';
  if(state.screen==='intro') body=`<section class="hero"><div class="eyebrow">excuse archive / 001</div><h1>더블클릭<br><em>핑계 전문가</em></h1><p>오늘의 상황을 고르면<br>그에 맞는 말을 조용히 정리해드립니다.</p><p class="subtle">다양한 버전 · 예상 반응 · 이어지는 답변</p><button class="cta" data-action="start">핑계 만들기 <span class="arrow">↗</span></button></section>`;
  if(state.screen==='question') body=question();
  if(state.screen==='analyzing') body=`<section class="analyze"><div class="orb"><span class="cursor"></span></div><h2>상황의 결을 살피는 중</h2><p>가장 자연스러운 문장과 다음 질문을 정리하고 있습니다.</p></section>`;
  if(state.screen==='results') body=results();
  app.innerHTML=`<div class="shell">${header()}<main>${body}</main><div class="footnote">당신의 하루를 대신 결정하지는 않습니다. 말만 정리해드립니다.</div></div>`;
}
function question(){const key=keys[state.index];return `<section class="question-wrap"><div class="progress">${keys.map((_,i)=>`<i class="${i<=state.index?'active':''}"></i>`).join('')}</div><div class="q-label">${key} / choose one</div><h1 class="question-title">${labels[key]}</h1><div class="options">${data[key].map(([name,desc])=>`<button class="option ${state.choices[key]===name?'selected':''}" data-value="${name}">${name}<small>${desc}</small></button>`).join('')}</div>${state.index>0?'<button class="back" data-action="back">← 이전 질문</button>':''}</section>`}
function makeResults(){const tone=state.choices.톤;const situation=state.choices.상황;const pool=templates[tone]||templates.담백하게;const phrase=situation==='컨디션 저하'?'컨디션이 좋지 않아서':situation==='수면 부족'?'잠을 거의 못 자서':situation==='집안 일정'?'집에 갑자기 일이 생겨서':situation==='이동 문제'?'이동이 어려워서':situation==='회복 필요'?'오늘은 회복이 필요해서':situation==='과제 마무리'?'정리할 일이 남아서':situation==='일정 겹침'?'다른 일정과 겹쳐서':situation==='날씨와 이동'?'날씨와 이동 상황 때문에':situation==='스트레스'?'최근 일정이 너무 많아서':situation==='시간 착각'?'시간을 잘못 확인해서':situation==='학교 일정'?'학교 일정이 생겨서':'오늘 상황 때문에';
  return pool.map((x,i)=>({type:x[0],text:x[1].replaceAll('{상황}',phrase),natural:['높음','높음','중간'][i],questions:x[3],reaction:reactions[(i+state.index+state.choices.상대.length)%reactions.length]}));}
function results(){if(!state.results.length) state.results=makeResults();return `<section class="results"><div class="results-head"><div><div class="q-label">today's excuse</div><h2>말을 골라보세요</h2></div><div class="results-meta">${state.choices.상대}<br><b>${state.choices.톤}</b></div></div><div class="result-list">${state.results.map((r,i)=>`<article class="result-card" style="animation-delay:${i*80}ms"><div class="result-type"><span>${r.type}</span><span>0${i+1}</span></div><p>${r.text}</p><div class="metrics"><span>자연스러움 <strong>${r.natural}</strong></span><span>질문 가능성 <strong>${r.questions}</strong></span></div><div class="reaction"><b>예상 반응 ·</b> “${r.reaction[0]}”<br><b>이렇게 답해보세요 ·</b> ${r.reaction[1]}</div><div class="result-actions"><button class="action primary" data-copy="${encodeURIComponent(r.text)}">복사하기</button><button class="action" data-action="dialogue" data-i="${i}">대화 계속하기</button></div></article>`).join('')}</div><div class="result-actions"><button class="action" data-action="again">다른 핑계</button><button class="action" data-action="reset">처음부터</button></div></section>`}
function showToast(msg){const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.append(t);setTimeout(()=>t.remove(),1800)}
app.addEventListener('click',e=>{const opt=e.target.closest('.option');if(opt){const key=keys[state.index];state.choices[key]=opt.dataset.value;if(state.index<keys.length-1){state.index++;render()}else{state.screen='analyzing';render();setTimeout(()=>{state.screen='results';render()},900)}return}const action=e.target.closest('[data-action]')?.dataset.action;if(action==='start'){state.screen='question';state.index=0;render()}if(action==='back'){state.index--;render()}if(action==='again'){state.results=[];state.screen='question';state.index=3;render()}if(action==='reset'){state.screen='intro';state.index=0;state.choices={};state.results=[];render()}if(action==='dialogue'){showToast('상황에 맞는 후속 답변을 함께 확인했어요.')}const copy=e.target.closest('[data-copy]')?.dataset.copy;if(copy){navigator.clipboard?.writeText(decodeURIComponent(copy));showToast('핑계를 복사했습니다.')}});
render();
