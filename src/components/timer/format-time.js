const formatTime = (totalMilliseconds = 0) => {
    const safeMilliseconds = Math.max(0, Number(totalMilliseconds) || 0);
    const totalTenths = Math.ceil(safeMilliseconds / 100);
    const hours = Math.floor(totalTenths / 36000);
    const minutes = Math.floor((totalTenths % 36000) / 600);
    const seconds = Math.floor((totalTenths % 600) / 10);
    const tenths = totalTenths % 10;

    if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
    }

    if (minutes > 0) {
        return `${minutes}:${seconds.toString().padStart(2, "0")}`;
    }

    return seconds < 10 && seconds > 0 ? `${seconds}.${tenths}` : seconds;
};

export default formatTime;
