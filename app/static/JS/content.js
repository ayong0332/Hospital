$(function () {
    let d1 = $('.title1')
    let str1 = "石林仁济医院"
    circle_font(d1, str1)
    wrapper_content()
    wrapper_title()

    $('#two').on('click', 'span', function () {
        test1($(this).attr('name'))
        $(this).siblings().removeClass('back1')
        $(this).addClass('back1')
    })

    $('#three div:nth-child(1)').on('click', function () {
        // console.log('sdfsdf')
        wrapper_content()
        wrapper_title()
        $(this).siblings().removeClass('back1')
        $(this).addClass('back1')
    })

    $('#three').on('click', 'div', function () {
        $(this).siblings().removeClass('back1')
        $(this).addClass('back1')
    })

    $('#three div:nth-child(2)').on('click', function () {
        $.get('/数据更新', function () { })
        wrapper_content()
        wrapper_title()
        $(this).siblings().removeClass('back1')
        $(this).addClass('back1')
    })

    $('#three div:nth-child(3)').on('click', function () {
        $.get('/数据更新3', function () { })
        wrapper_content()
        wrapper_title()
        $(this).siblings().removeClass('back1')
        $(this).addClass('back1')
    })
    $('#three div:nth-child(4)').on('click', statistics_operation)
    $('#three div:nth-child(5)').on('click', statistics_expense)
    $('#three div:nth-child(6)').on('click', statistics_own_expense)
    $('#three div:nth-child(7)').on('click', test2)
    $('#three div:nth-child(9)').on('click', medical)

    $('div.wrapper').on('input','input',blood_glucose)





})