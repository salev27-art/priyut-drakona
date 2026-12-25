(() => {
 const viewer=document.querySelector('#guest-view'),image=viewer.querySelector('img');
 document.querySelectorAll('.guest-pic').forEach(button=>button.onclick=()=>{
  const pic=button.querySelector('img');
  image.src=pic.dataset.full||pic.src; image.alt=pic.alt;
  viewer.showModal();viewer.scrollTo(0,0);
 });
 viewer.querySelector('button').onclick=()=>viewer.close();
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
 viewer.onclose=()=>{image.classList.remove('large');image.removeAttribute('src')};
 image.onclick=e=>{
  const x=e.offsetX/image.width,y=e.offsetY/image.height;
  image.classList.toggle('large');
  viewer.scrollTo(image.width*x-viewer.clientWidth/2,image.height*y-viewer.clientHeight/2);
 };
})();
const guestbookSection=document.getElementById('guestbook');
if('IntersectionObserver' in window){
 const watchBook=new IntersectionObserver(entries=>{
  if(entries[0].isIntersecting){guestbookSection.classList.add('nearby');watchBook.disconnect()}
 },{rootMargin:'1000px'});
 watchBook.observe(guestbookSection);
}else guestbookSection.classList.add('nearby');
