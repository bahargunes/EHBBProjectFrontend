export const validate = (data) => {
    let newErrors = {}
    if (data.platformName.length > 50) {
        newErrors.platformName = "Platform Name should not exceed 50 characters."
    }
    if (data.remarks.length > 400) {
        newErrors.remarks = "Remarks should not exceed 400 characters"
    }
    
    
    if ( data.lenght < 0) {
        newErrors.lenght = "Length cannot be negative";
    }
    if ( data.width < 0) {
        newErrors.width = "Width cannot be negative";
    }
    if ( data.height < 0) {
        newErrors.height = "Height cannot be negative";
    }
    if ( data.weight < 0) {
        newErrors.weight = "Weight cannot be negative";
    }
    if ( data.maxSpeed < 0) {
        newErrors.maxSpeed = "Max Speed cannot be negative";
    }
    if ( data.minSpeed < 0) {
        newErrors.minSpeed = "Min Speed cannot be negative";
    }

    if (data.lenght === "" || data.lenght == null) {
        newErrors.lenght = "Length cannot be empty"
    }
    if (data.width === "" || data.width == null) {
        newErrors.width = "Width cannot be empty"
    }
    if (data.height === "" || data.height == null) {
        newErrors.height = "Leight cannot be empty"
    }
    if (data.weight === "" || data.weight == null) {
        newErrors.weight = "Weight cannot be empty"
    }
    if (data.maxSpeed === "" || data.maxSpeed == null) {
        newErrors.maxSpeed = "Max Speed cannot be empty"
    }
    if (data.minSpeed === "" || data.minSpeed == null) {
        newErrors.minSpeed = "Min Speed cannot be empty"
    }

    if (data.latitude === "" || data.latitude == null) {
        newErrors.latitude = "Latitude cannot be empty"
    }
    if (data.longitude === "" || data.longitude == null) {
        newErrors.longitude = "Longitude cannot be empty"
    }
    if (data.latitude > 90 || data.latitude < -90) {
        newErrors.latitude = "Latitude shoul be between (-90,90) degress."
    }
    if (data.longitude > 180 || data.longitude < -180) {
        newErrors.longitude = "Longitude should be between (-180,180) degress."
    }
    return newErrors;
}