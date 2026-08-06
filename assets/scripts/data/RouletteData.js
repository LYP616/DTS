var RouletteData = {
    ALLROATE: 360,//360 degrees
    num: 8, // Number of wheel grid cells
    deviation: 5, // Offset (prevents the wheel pointer from pointing exactly between two cells)
    offset: 22.5, // Angle offset
    //Wheel angle data
    zhuanpanData: {
        default: {}
    },

    duration: 3, //Rotation duration
    rotateNum: 3, //Number of rotations (n - 1)

    load: function () {
        for (let i = 1; i < 9; i++) {
            this.zhuanpanData[i] = {
                start: (this.num - (9 - i)) * this.ALLROATE / this.num - this.offset + this.deviation, end: (this.num - (8 - i)) * this.ALLROATE / this.num - this.offset - this.deviation
            }
        }
    }
};
RouletteData.load();

module.exports = RouletteData;
