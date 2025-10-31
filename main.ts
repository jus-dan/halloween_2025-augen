let Kette = smartfeldAktoren.createChain(DigitalPin.P0, DigitalPin.P14, 2)
let Modus = 0
basic.showIcon(IconNames.Skull)
basic.forever(function () {
    if (Modus == 1) {
        Kette.setColorChain(0, 255, 0)
        basic.pause(30)
        Kette.setColorChain(0, 0, 0)
        basic.pause(30)
    } else {
        for (let Index = 0; Index <= 50; Index++) {
            Kette.setColorChain(3 * Index, 0, 0)
            basic.pause(10)
        }
        for (let Index = 0; Index <= 50; Index++) {
            Kette.setColorChain(150 - 3 * Index, 0, 0)
            basic.pause(10)
        }
    }
    basic.pause(10)
})
basic.forever(function () {
    if (smartfeldSensoren.measureInCentimetersV2(DigitalPin.P1) > 200) {
        Modus = 0
    } else {
        Modus = 1
        basic.pause(5000)
    }
    basic.pause(100)
})
