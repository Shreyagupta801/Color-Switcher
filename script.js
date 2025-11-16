const butttons = document.querySelectorAll('.button');

butttons.forEach(function(button)
{
    button.addEventListener('click',function(e){
        const bg = window.getComputedStyle(e.target).backgroundColor;
        document.body.style.backgroundColor=bg;
    });
});