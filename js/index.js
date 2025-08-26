$(document).ready(function(){
    $('.section .menu').mouseenter(function(){
        $('.wrap1').stop().slideDown()
        $('.section>span').stop().slideDown()
    })
    $('.section .menu').mouseleave(function(){
        $('.wrap1').stop().slideUp()
        $('.section>span').stop().slideUp()
    })

    $('.scrtop').click(function(e){
        e.preventDefault()
        $('html,body').stop().animate({
            scrollTop : 0
        },800)
    })

        let pageOT = $('.mainslide').offset().top

        $(window).scroll(function () {
            if($(window).scrollTop() >= pageOT){
                $('header').slideUp()
            }else{
                $('header').slideDown()
            }
        })
    $('.button .y').click(function(e){
        e.preventDefault()
        $('.button').removeClass('show')
        $('.button').addClass('hide')
        // $('.button').addClass('show')
    })
    $('.button .f').click(function(e){
        e.preventDefault()
        $('.button').removeClass('hide')
        $('.button').addClass('show')
    })

})
// $(document).ready(function(){
//     $('.section .menu').hover(function(){
//         $('.wrap1').slideToggle()
//         $('.section>span').slideToggle()
//     })

  
// })