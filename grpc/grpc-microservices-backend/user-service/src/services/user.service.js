import { findUserById } from "../repository/user.repository.js";
import { getUserFromCache, setUserToCache } from "../cache/user.cache";

export async function getUserById(userId) {
    const cachedUser = await getUserFromCache(userId);
    if(cachedUser) {
        console.log("User fetched from Redis.");
        return cachedUser;
    }
    const user = await findUserById(userId);
    if(!user) {
        throw new Error("User not found");
    }
    await setUserToCache(userId, user);

    return user;
}