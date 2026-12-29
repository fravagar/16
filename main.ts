input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    OLED.clear()
})
input.onButtonPressed(Button.A, function () {
    i = 5
    OLED.clear()
    while (i < 63) {
        OLED.drawRectangle(
        0,
        i,
        127,
        i
        )
        i = i + 10
    }
})
input.onButtonPressed(Button.B, function () {
    i = 5
    OLED.clear()
    while (i < 128) {
        OLED.drawRectangle(
        i,
        0,
        i,
        63
        )
        i = i + 10
    }
})
let i = 0
OLED.init(128, 64)
