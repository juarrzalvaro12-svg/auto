basic.forever(function () {
    basic.showLeds(`
        . . . . .
        . # . # .
        . . . . .
        # . . . #
        . # # # .
        `)
    robotbit.Servo(robotbit.Servos.S1, 0)
    robotbit.Servo(robotbit.Servos.S1, 180)
    basic.pause(1000)
    robotbit.Servo(robotbit.Servos.S2, 180)
    robotbit.Servo(robotbit.Servos.S2, 0)
    basic.showLeds(`
        . # . # .
        # # # # #
        # # # # #
        . # # # .
        . . # . .
        `)
})
