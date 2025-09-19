const API = 'http://localhost:5000/api';
let token = '';

document.addEventListener('DOMContentLoaded', async () => {
  const track = document.querySelector('.carousel-track');
  const prevButton = document.querySelector('.prev');
  const nextButton = document.querySelector('.next');
  let peliculas = [];
  let index = 0;
  let interval;

  // Registro
  document.getElementById('btn-register').addEventListener('click', async () => {
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const res = await fetch(`${API}/auth/register`, {
      method: 'POST',
      headers:{ 'Content-Type':'application/json' },
      body: JSON.stringify({ nombre,email,password })
    });
    const data = await res.json();
    token = data.token;
    alert('Registrado y token guardado');
  });

  // Login
  document.getElementById('btn-login').addEventListener('click', async () => {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const res = await fetch(`${API}/auth/login`, {
      method: 'POST',
      headers:{ 'Content-Type':'application/json' },
      body: JSON.stringify({ email,password })
    });
    const data = await res.json();
    token = data.token;
    alert('Login exitoso y token guardado');
  });

  // Crear película
  document.getElementById('btn-crear').addEventListener('click', async () => {
    const titulo = document.getElementById('titulo').value;
    const descripcion = document.getElementById('descripcion').value;
    const imagen = document.getElementById('imagen').files[0];
    const formData = new FormData();
    formData.append('titulo', titulo);
    formData.append('descripcion', descripcion);
    formData.append('imagen', imagen);
    await fetch(`${API}/peliculas`, {
      method: 'POST',
      body: formData,
      headers: { 'x-auth-token': token }
    });
    await cargarPeliculas();
  });

  async function cargarPeliculas() {
    const res = await fetch(`${API}/peliculas`);
    peliculas = await res.json();
    track.innerHTML = '';
    peliculas.forEach(p => {
      const img = document.createElement('img');
      img.src = `http://localhost:5000/uploads/${p.imagen}`;
      img.alt = p.titulo;
      track.appendChild(img);
    });
  }

  function mostrarSlide(i) {
    if(peliculas.length===0) return;
    if(i<0) i=peliculas.length-1;
    if(i>=peliculas.length) i=0;
    index=i;
    track.style.transform = `translateX(-${index*400}px)`;
  }

  function iniciarAutoPlay() { interval=setInterval(()=>mostrarSlide(index+1),4000); }
  function reiniciarAutoPlay(){ clearInterval(interval); iniciarAutoPlay(); }

  prevButton.addEventListener('click',()=>{ mostrarSlide(index-1); reiniciarAutoPlay(); });
  nextButton.addEventListener('click',()=>{ mostrarSlide(index+1); reiniciarAutoPlay(); });

  await cargarPeliculas();
  mostrarSlide(0);
  iniciarAutoPlay();
});
