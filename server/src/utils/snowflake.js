class Snowflake {
  constructor(workerId = 1) {
    this.workerId = BigInt(workerId);
    this.sequence = 0n;
    this.lastTimestamp = -1n;

    this.workerIdBits = 5n;
    this.sequenceBits = 12n;

    this.maxWorkerId = (1n << this.workerIdBits) - 1n;

    this.workerIdShift = this.sequenceBits;
    this.timestampShift = this.sequenceBits + this.workerIdBits;

    this.sequenceMask = (1n << this.sequenceBits) - 1n;

    this.epoch = 1700000000000n; // custom epoch
  }

  currentTimestamp() {
    return BigInt(Date.now());
  }

  nextId() {
    let timestamp = this.currentTimestamp();

    if (timestamp < this.lastTimestamp) {
      throw new Error("Clock moved backwards");
    }

    if (timestamp === this.lastTimestamp) {
      this.sequence = (this.sequence + 1n) & this.sequenceMask;
      if (this.sequence === 0n) {
        while ((timestamp = this.currentTimestamp()) <= this.lastTimestamp) {}
      }
    } else {
      this.sequence = 0n;
    }

    this.lastTimestamp = timestamp;

    return (
      ((timestamp - this.epoch) << this.timestampShift) |
      (this.workerId << this.workerIdShift) |
      this.sequence
    );
  }
}

module.exports = Snowflake;
