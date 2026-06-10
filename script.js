document.addEventListener('DOMContentLoaded', ()=>{
  const enterBtn = document.getElementById('enterBtn')
  const priceScreen = document.getElementById('priceScreen')
  const welcomeScreen = document.getElementById('welcomeScreen')
  const backBtn = document.getElementById('backBtn')

  enterBtn.addEventListener('click', ()=>{
    welcomeScreen.classList.remove('visible')
    priceScreen.classList.add('visible')
    window.scrollTo(0,0)
  })

  backBtn.addEventListener('click', ()=>{
    priceScreen.classList.remove('visible')
    welcomeScreen.classList.add('visible')
    window.scrollTo(0,0)
  })

  // Smooth anchor navigation for TOC
  document.querySelectorAll('a.toc-link').forEach(a=>{
    a.addEventListener('click', (e)=>{
      e.preventDefault()
      const id = a.getAttribute('href').slice(1)
      const el = document.getElementById(id)
      if(el) el.scrollIntoView({behavior:'smooth', block:'start'})
    })
  })
})
