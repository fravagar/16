input.onButtonPressed(Button.A, function () {
    OLED.clear()
    for (let contador = 0; contador <= 100; contador++) {
        OLED.writeString("Contador: ")
        OLED.writeNum(contador)
        OLED.writeString(" %")
        OLED.clear()
    }
})
input.onButtonPressed(Button.B, function () {
    OLED.clear()
    for (let contador = 0; contador <= 100; contador++) {
        OLED.drawLoading(contador)
    }
})
OLED.init(128, 64)
OLED.writeStringNewLine("Hola Mundo!")
basic.pause(200)
