export class ObjectId {
  private data: Buffer;

  private static processRandom: Buffer = Buffer.allocUnsafe(4);
  private static counter: number = Math.floor(Math.random() * 0xFFFFFF);

  static {
    for (let i = 0; i < 4; i++) {
      ObjectId.processRandom[i] = Math.floor(Math.random() * 256);
    }
  }

  constructor(type: number, timestamp: number) {
    this.data = Buffer.allocUnsafe(14);
    
    this.data.writeUInt8(type, 0);
    this.data.writeUIntBE(timestamp, 1, 6);
    this.data.set(ObjectId.processRandom, 7);
    this.data.writeUIntBE(ObjectId.counter, 11, 3);
    ObjectId.counter = (ObjectId.counter + 1) & 0xFFFFFF;
  }

  static generate(type?: number): ObjectId {
    return new ObjectId(type ?? 0, Date.now());
  }
  
  toString(encoding?: 'hex' | 'base64'): string {
    return this.data.toString(encoding ?? 'hex');
  }
}