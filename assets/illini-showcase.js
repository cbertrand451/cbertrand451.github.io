(() => {
  const chapters = [...document.querySelectorAll('.play-chapter')];
  const nodes = [...document.querySelectorAll('.play-node')];
  const board = document.querySelector('.pipeline-board');
  const ball = document.querySelector('.data-ball');
  const positions = [[22,12],[75,27],[22,42],[75,57],[22,72],[75,87]];
  let scheduled = false;
  function updatePlay() {
    scheduled = false;
    const mobile = matchMedia('(max-width:760px)').matches;
    const target = mobile ? board.getBoundingClientRect().bottom + (innerHeight - board.offsetHeight) * .35 : innerHeight * .45;
    const tops = chapters.map(chapter => chapter.getBoundingClientRect().top);
    let progress = 0;
    for (let i=0; i<tops.length-1; i++) {
      if (target >= tops[i]) progress = i + Math.min(1, (target-tops[i])/(tops[i+1]-tops[i]));
    }
    const current = Math.round(progress);
    nodes.forEach((node,index) => {
      if (index===current) node.setAttribute('aria-current','step');
      else node.removeAttribute('aria-current');
      chapters[index].classList.toggle('is-active',index===current);
    });
    const first = Math.floor(progress);
    const last = Math.min(first+1,positions.length-1);
    const fraction = progress-first;
    const x = positions[first][0] + (positions[last][0]-positions[first][0])*fraction;
    const y = positions[first][1] + (positions[last][1]-positions[first][1])*fraction;
    ball.style.left=x+'%';
    ball.style.top=y+'%';
    document.querySelector('.play-position').textContent=nodes[current].innerText.trim();
  }
  function schedule() {
    if (!scheduled) { scheduled=true; requestAnimationFrame(updatePlay); }
  }
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  updatePlay();

  let collected=false;
  document.getElementById('collect-record').addEventListener('click',() => {
    collected=!collected;
    document.getElementById('collect-output').textContent=collected
      ? 'Roster entry collected → player name + season played + hometown'
      : 'No entry collected yet.';
    document.getElementById('collect-record').textContent=collected?'Reset collection':'Collect a roster entry';
  });
  document.getElementById('build-table').addEventListener('click',() => {
    const output=document.getElementById('table-output');
    output.replaceChildren();
    const table=document.createElement('table');
    const caption=document.createElement('caption');
    caption.textContent='Illustrative table structure';
    table.append(caption);
    const head=table.createTHead().insertRow();
    ['Player','Season','Hometown'].forEach(label => {
      const cell=document.createElement('th');cell.scope='col';cell.textContent=label;head.append(cell);
    });
    const row=table.createTBody().insertRow();
    ['Name from roster','Season membership','Place from biography'].forEach(text => {
      row.insertCell().textContent=text;
    });
    output.append(table);
  });
  document.getElementById('store-records').addEventListener('click',() => {
    document.getElementById('store-output').textContent='Saved collection → player profiles + season tables + team records';
  });
  document.querySelectorAll('[data-check]').forEach(button => {
    button.addEventListener('click',() => {
      document.querySelectorAll('[data-check]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
      document.getElementById('check-output').textContent=button.dataset.check==='valid'
        ? 'Validation passed → new collection published'
        : 'Empty download rejected → saved collection retained';
    });
  });
  const flows={
    players:'Player records → grouped by player → career view',
    teams:'Team records → grouped by season → team overview',
    places:'Hometowns → geographic coordinates → recruiting map',
  };
  document.querySelectorAll('[data-analysis]').forEach(button => {
    button.addEventListener('click',() => {
      document.querySelectorAll('[data-analysis]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
      document.querySelector('.analysis-flow').textContent=flows[button.dataset.analysis];
    });
  });
})();
