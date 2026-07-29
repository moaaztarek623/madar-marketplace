/*
    1- current means the current Schema you are trying to update
    2- updates means the new data coming from the request body (req.body)
    3- the function will return true if there is any change in the data, otherwise it will return false
*/
module.exports = (current, updates) => {
    const hasChanges = Object.keys(updates).some((key) => updates[key] !== current[key]);
    
    return hasChanges;
};