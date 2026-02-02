const checkTime = (req, res, next) => {
    const date = new Date();
    const day = date.getDay(); // 0 is Sunday, 1 is Monday... 5 is Friday
    const hour = date.getHours();

    // Check: Monday(1) to Friday(5) AND between 9:00 and 17:00
    if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
        next(); // It's working hours! Proceed to the page.
    } else {
        res.send("<h1>Sorry! We are only open Monday to Friday, from 9:00 to 17:00.</h1>");
    }
};

module.exports = checkTime;