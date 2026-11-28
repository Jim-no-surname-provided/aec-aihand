//% block="AI Hand" color="#267A72" weight=0
//% groups=['others', 'Color Detection', 'Number Detection']
namespace aiHand {
    // Targets for setting one finger's position
    export enum Finger {
        Thumb,
        Index,
        Middle,
        Ring,
        Little,
    }

    // Targets for opening and closing the hand
    export enum FingerHand {
        Thumb,
        Index,
        Middle,
        Ring,
        Little,
        Hand,
    }

    // Directions the hand can face
    export enum Direction {
        Left,
        Middle,
        Right,
    }


    // The range to be used for each servomotor
    const range = StartbitV2.startbit_servorange.range1

    //% blockId=aec_aihand_open
    //% block="Open $fingerHand"
    //% weight=90
    export function open(fingerHand: FingerHand): void {
        if (fingerHand === FingerHand.Hand) {
            setFinger(Finger.Thumb, 100)
            setFinger(Finger.Index, 100)
            setFinger(Finger.Middle, 100)
            setFinger(Finger.Ring, 100)
            setFinger(Finger.Little, 100)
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
            setFinger(Finger.Thumb, 0)
            setFinger(Finger.Index, 0)
            setFinger(Finger.Middle, 0)
            setFinger(Finger.Ring, 0)
            setFinger(Finger.Little, 0)
        }
        else {
            setFinger(fingerHand as number as Finger, 0)
        }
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

    //% blockId=aec_aihand_set_finger
    //% block="Set finger $finger to $percentage \\%"
    //% subcategory="Advanced"
    //% percentage.min=0
    //% percentage.max=100
    //% percentage.defl=50
    export function setFinger(finger: Finger, percentage: number): void {
        // Constraint
        percentage = Math.min(100, Math.max(0, percentage))

        // Limit opening to the 80-degree travel between 50 and 130 degrees
        const travel = percentage * 80 / 100

        // The thumb turns in the opposite direction to the other fingers
        const angle = finger === Finger.Thumb ?
            130 - travel :
            50 + travel

        // Send the target to the selected servo port
        StartbitV2.setPwmServo(range, finger + 1, angle)
    }

    // Colors available in the detection block
    export enum Color {
        Red,
        Green,
        Blue,
        White,
        Black
    }

    //% blockId=aec_aihand_is_color
    //% block="Is color probably $color"
    //% group="Color Detection"
    export function isColorProbably(color: Color): boolean {
        return wondercam.isDetectedColorId(color);
    }

    //% blockId=aec_aihand_is_number
    //% block="Is number probably $number"
    //% group="Number Detection"
    //% subcategory="Advanced"
    export function isNumberProbably(number: number): boolean {
        return wondercam.NumberWithMaxConfidence() == number;
    }
}

// Start the controller before the project's on start code runs
StartbitV2.startbit_Init();
