import captainModel from "../models/captain.model.js";

export const createCaptain = async ({
    firstname, lastname, email, password,
    color, plate, capacity, vehicleType
}) => {
    // console.log(firstname, lastname, email, password, plate, capacity, vehicleType);
    if (!firstname || !email || !lastname || !password || !color || !plate || !capacity || !vehicleType) {
        throw new Error("all fields are required")
    }
    const captain = captainModel.create(
        {
            fullname: {
                firstname,
                lastname
            },
            email,
            password,
            vehicle: {
                color,
                plate,
                capacity,
                vehicleType
            }
        }
    )
    return captain
}
