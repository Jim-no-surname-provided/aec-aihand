namespace aiHand {
    let cameraInitialized = false

    function readCameraResult(mode: wondercam.Functions): void {
        // Connect to WonderCam the first time a camera block runs
        if (!cameraInitialized) {
            wondercam.wondercam_init(wondercam.DEV_ADDR.x32)
            cameraInitialized = true
        }

        // Switch modes only when the camera needs a different one
        if (!wondercam.CurrentFuncIs(mode)) {
            wondercam.ChangeFunc(mode)
        }

        wondercam.UpdateResult()
    }

    //% blockId=aec_aihand_is_color
    //% block="Is the color probably $colorId"
    //% group="Color Detection"
    export function isColorProbably(colorId: number): boolean {
        readCameraResult(wondercam.Functions.ColorDetect)
        return wondercam.isDetectedColorId(colorId)
    }

    //% blockId=aec_aihand_is_number
    //% block="Is the number probably $number"
    //% group="Number Detection"
    //% subcategory="Advanced"
    export function isNumberProbably(number: number): boolean {
        const detected = detectedNumber()
        return detected !== 0 && detected === number
    }

    //% blockId=aec_aihand_detected_number
    //% block="Detected number"
    //% group="Number Detection"
    //% subcategory="Advanced"
    export function detectedNumber(): number {
        readCameraResult(wondercam.Functions.NumberRecognition)
        return wondercam.NumberWithMaxConfidence()
    }

    // //% blockId=aec_aihand_is_waste_card
    // //% block="Is the waste card probably $cardId"
    // //% group="Waste Card Detection"
    // //% subcategory="Advanced"
    // //% cardId.min=2
    // //% cardId.max=13
    // //% cardId.defl=2
    // export function isWasteCardProbably(cardId: number): boolean {
    //     const detected = detectedWasteCard()
    //     return detected !== 0 && detected === cardId
    // }

    // //% blockId=aec_aihand_detected_waste_card
    // //% block="Detected waste card ID"
    // //% group="Waste Card Detection"
    // //% subcategory="Advanced"
    // export function detectedWasteCard(): number {
    //     readCameraResult(wondercam.Functions.Classification)

    //     // Accept card IDs above the confidence threshold from Hiwonder's lesson
    //     const cardId = wondercam.MaxConfidenceID()
    //     return cardId >= 2 && cardId <= 13 && wondercam.MaxConfidence() > 0.4 ? cardId : 0
    // }
    
}
