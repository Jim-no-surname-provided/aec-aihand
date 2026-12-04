let testsRunning = false
let numberTestRunning = false

function finishTest(): void {
    music.play(music.tonePlayable(622, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    music.play(music.tonePlayable(698, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    music.play(music.tonePlayable(784, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    music.play(music.tonePlayable(698, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
    basic.pause(1000)
}

function testHand(testNumber: number): void {
    basic.showNumber(testNumber)

    // Watch all five fingers close and open together
    aiHand.close(aiHand.FingerHand.Hand)
    basic.pause(1000)
    aiHand.open(aiHand.FingerHand.Hand)
    finishTest()
}

function testFinger(testNumber: number, finger: aiHand.Finger): void {
    basic.showNumber(testNumber)

    // Watch one finger move from closed to halfway open to fully open
    aiHand.setFinger(finger, 0)
    basic.pause(1000)
    aiHand.setFinger(finger, 50)
    basic.pause(1000)
    aiHand.setFinger(finger, 100)
    finishTest()
}

function testRotation(testNumber: number): void {
    basic.showNumber(testNumber)

    // Check both directions and finish facing forward
    aiHand.face(aiHand.Direction.Left)
    basic.pause(1000)
    aiHand.face(aiHand.Direction.Right)
    basic.pause(1000)
    aiHand.face(aiHand.Direction.Middle)
    finishTest()
}

function runTests(): void {
    // Keep the display available for the active test
    if (testsRunning || numberTestRunning) {
        return
    }
    testsRunning = true

    testHand(1)
    testFinger(2, aiHand.Finger.Thumb)
    testFinger(3, aiHand.Finger.Index)
    testFinger(4, aiHand.Finger.Middle)
    testFinger(5, aiHand.Finger.Ring)
    testFinger(6, aiHand.Finger.Little)
    testRotation(7)
    aiHand.close(aiHand.FingerHand.Hand)
    basic.showIcon(IconNames.Fabulous)

    testsRunning = false
}

input.onButtonPressed(Button.A, runTests)

input.onButtonPressed(Button.B, function () {
    if (testsRunning) {
        return
    }

    numberTestRunning = !numberTestRunning
    if (!numberTestRunning) {
        basic.clearScreen()
    }
})

basic.forever(function () {
    if (!numberTestRunning) {
        return
    }

    // Check again in case Button B was pressed during the camera read
    const detected = aiHand.detectedNumber()
    if (numberTestRunning) {
        basic.showNumber(detected, 50)
    }
})
