//% block="AI Hand" color="#267A72" weight=0
//% groups=['others', 'Color Detection', 'Number Detection', 'Waste Card Detection']
namespace aiHand {
    // Targets for setting one finger's position
    export enum Finger {
        //% block="Thumb"
        Thumb = 2,
        //% block="Index"
        Index,
        //% block="Middle"
        Middle,
        //% block="Ring"
        Ring,
        //% block="Little"
        Little,
    }

    // Targets for opening and closing the hand
    export enum FingerHand {
        //% block="Hand"
        Hand = 1,
        //% block="Thumb" useLoc=aiHand.Finger.Thumb
        Thumb,
        //% block="Index" useLoc=aiHand.Finger.Index
        Index,
        //% block="Middle" useLoc=aiHand.Finger.Middle
        Middle,
        //% block="Ring" useLoc=aiHand.Finger.Ring
        Ring,
        //% block="Little" useLoc=aiHand.Finger.Little
        Little,
    }

    // Directions the hand can face
    export enum Direction {
        //% block="Left"
        Left,
        //% block="Middle"
        Middle,
        //% block="Right"
        Right,
    }


    // The range to be used for each servomotor
    const range = StartbitV2.startbit_servorange.range1

    //% blockId=aec_aihand_open
    //% block="Open $fingerHand"
    //% weight=90
    export function open(fingerHand: FingerHand): void {
        if (fingerHand === FingerHand.Hand) {
            setFinger(Finger.Thumb, 100, false)
            setFinger(Finger.Index, 100, false)
            setFinger(Finger.Middle, 100, false)
            setFinger(Finger.Ring, 100, false)
            setFinger(Finger.Little, 100, true)
        }
        else {
            setFinger(fingerHand as number as Finger, 100)
        }

    }

    //% blockId=aec_aihand_close
    //% block="Close $fingerHand"
    //% weight=80
    export function close(fingerHand: FingerHand): void {
        if (fingerHand === FingerHand.Hand) {
            setFinger(Finger.Thumb, 0, false)
            setFinger(Finger.Index, 0, false)
            setFinger(Finger.Middle, 0, false)
            setFinger(Finger.Ring, 0, false)
            setFinger(Finger.Little, 0, true)
        }
        else {
            setFinger(fingerHand as number as Finger, 0)
        }
    }

    //% blockId=aec_aihand_grab
    //% block="Grab"
    //% weight=75
    export function grab(): void {
            setFinger(Finger.Thumb, 20, false)
            setFinger(Finger.Index, 20, false)
            setFinger(Finger.Middle, 20, false)
            setFinger(Finger.Ring, 20, false)
            setFinger(Finger.Little, 20, true)
    }

    //% blockId=aec_aihand_face
    //% block="Face $direction"
    //% weight=70
    export function face(direction: Direction): void {
        // Read left and right from the side facing the WonderCam
        switch (direction) {
            case Direction.Left:
                StartbitV2.setPwmServo(range, 6, 180)
                break;
            case Direction.Middle:
                StartbitV2.setPwmServo(range, 6, 90)
                break;
            case Direction.Right:
                StartbitV2.setPwmServo(range, 6, 0)
                break;

        }
    }

    // Little helper for a larp
    function angleFromPercentage(percentage: number, closedAngle: number, openAngle: number): number {
        return closedAngle + (openAngle - closedAngle) * percentage / 100
    }

    //% blockId=aec_aihand_set_finger
    //% block="Set finger $finger to $percentage \\% open"
    //% subcategory="Advanced"
    //% percentage.min=0
    //% percentage.max=100
    //% percentage.defl=50
    export function setFinger(finger: Finger, percentage: number, untilDone: boolean = true): void {
        // Constraint
        percentage = Math.min(100, Math.max(0, percentage))

        // The thumb turns in the opposite direction to the other fingers.
        const angle = finger === Finger.Thumb ?
            angleFromPercentage(percentage, 130, 50) :
            angleFromPercentage(percentage, 50, 130)

        // Send the target to the selected servo port
        const duration = 500
        StartbitV2.setPwmServo(range, finger, angle, duration)

        // Wait until it finishes, with a bit extra to account for issues like resistance
        if (untilDone) {
            basic.pause(duration + 300)
        }
    }
}

// Start the controller before the project's on start code runs
StartbitV2.startbit_Init();
