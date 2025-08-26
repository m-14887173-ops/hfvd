let strip = neopixel.create(DigitalPin.P1, 8, NeoPixelMode.RGB)
strip.setPixelWhiteLED(0, neopixel.colors(NeoPixelColors.Orange))
basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P0) == 0) {
        strip.rotate(1)
        basic.pause(200)
    } else {
        strip.rotate(-1)
        basic.pause(200)
    }
    strip.show()
})
