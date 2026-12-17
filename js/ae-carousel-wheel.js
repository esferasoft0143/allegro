
(function(){
  var track=document.querySelector('.ae-home #experience .ae-track');
  if(!track)return;
  track.addEventListener('wheel',function(event){
    if(!event.ctrlKey && Math.abs(event.deltaX)>Math.abs(event.deltaY)) event.stopPropagation();
  },{passive:true});
})();
