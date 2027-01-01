const presets = [
    { id: "one-minute", label: "1 min", duration: 60, increment: 0 },
    { id: "one-minute-one", label: "1 min | 1 sec", duration: 60, increment: 1 },
    { id: "two-minutes", label: "2 min", duration: 120, increment: 0 },
    { id: "two-minutes-one", label: "2 min | 1 sec", duration: 120, increment: 1 },
    { id: "three-minutes", label: "3 min", duration: 180, increment: 0 },
    { id: "three-minutes-two", label: "3 min | 2 sec", duration: 180, increment: 2 },
    { id: "five-minutes", label: "5 min", duration: 300, increment: 0 },
    { id: "five-minutes-five", label: "5 min | 5 sec", duration: 300, increment: 5 },
    { id: "ten-minutes", label: "10 min", duration: 600, increment: 0 },
    { id: "ten-minutes-five", label: "10 min | 5 sec", duration: 600, increment: 5 },
    { id: "fifteen-minutes", label: "15 min", duration: 900, increment: 0 },
    { id: "fifteen-minutes-ten", label: "15 min | 10 sec", duration: 900, increment: 10 },
    { id: "twenty-minutes", label: "20 min", duration: 1200, increment: 0 },
    { id: "thirty-minutes", label: "30 min", duration: 1800, increment: 0 },
    { id: "forty-five-minutes", label: "45 min", duration: 2700, increment: 0 },
    { id: "sixty-minutes", label: "60 min", duration: 3600, increment: 0 },
];

export default presets;
