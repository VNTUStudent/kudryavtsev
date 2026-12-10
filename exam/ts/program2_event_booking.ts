class EventEntry {
    code: string;
    name: string;
    capacity: number;
    rate: number;
    used: number;
    constructor(code: string, name: string, capacity: number, rate: number) {
        this.code = code;
        this.name = name;
        this.capacity = capacity;
        this.rate = rate;
        this.used = 0;
    }
    available() {
        return this.capacity - this.used;
    }
    charge() {
        return this.used * this.rate;
    }
    reserve(amount: number) {
        if (amount <= 0 || amount > this.available()) {
            return false;
        }
        this.used += amount;
        return true;
    }
    release(amount: number) {
        if (amount <= 0 || amount > this.used) {
            return false;
        }
        this.used -= amount;
        return true;
    }
}
class Store {
    private items: Map<string, EventEntry>;
    constructor() {
        this.items = new Map<string, EventEntry>();
    }
    add(record: EventEntry) {
        if (this.items.has(record.code)) {
            return false;
        }
        this.items.set(record.code, record);
        return true;
    }
    find(code: string) {
        return this.items.get(code);
    }
    all() {
        return Array.from(this.items.values());
    }
}
class BookingService {
    private store: Store;
    constructor(store: Store) {
        this.store = store;
    }
    register(code: string, name: string, capacity: number, rate: number) {
        if (!code || !name || capacity <= 0 || rate < 0) {
            return false;
        }
        return this.store.add(new EventEntry(code, name, capacity, rate));
    }
    reserve(code: string, amount: number) {
        const record = this.store.find(code);
        if (!record) {
            return false;
        }
        return record.reserve(amount);
    }
    release(code: string, amount: number) {
        const record = this.store.find(code);
        if (!record) {
            return false;
        }
        return record.release(amount);
    }
    totalCharge() {
        let total = 0;
        for (const record of this.store.all()) {
            total += record.charge();
        }
        return total;
    }
    totalAvailable() {
        let total = 0;
        for (const record of this.store.all()) {
            total += record.available();
        }
        return total;
    }
    active() {
        const result: EventEntry[] = [];
        for (const record of this.store.all()) {
            if (record.used > 0) {
                result.push(record);
            }
        }
        return result;
    }
    expensive(minimum: number) {
        const result: EventEntry[] = [];
        for (const record of this.store.all()) {
            if (record.rate >= minimum) {
                result.push(record);
            }
        }
        return result;
    }
    busiest() {
        let best: EventEntry | null = null;
        for (const record of this.store.all()) {
            if (best === null || record.used > best.used) {
                best = record;
            }
        }
        return best;
    }
    special() {
        let count = 0;
        for (const record of this.store.all()) {
            const percent = Math.floor(record.used * 100 / record.capacity);
            if (percent >= 50) {
                count++;
            }
        }
        return count;
    }
    printReport() {
        console.log("REPORT: Event booking");
        for (const record of this.store.all()) {
            console.log(record.code, record.name, record.used,
                record.available(), record.charge());
        }
        console.log("Total charge:", this.totalCharge());
        console.log("Available:", this.totalAvailable());
        console.log("Active:", this.active().length);
        console.log("Rate >= 50:", this.expensive(50).length);
        console.log("Popular events:", this.special());
        const best = this.busiest();
        if (best !== null) {
            console.log("Busiest:", best.code);
        }
    }
}
function show(label: string, success: boolean) {
    console.log(label, success ? "OK" : "REJECTED");
}
function main() {
    const store = new Store();
    const service = new BookingService(store);
    show("Register A", service.register("A", "Concert", 24, 90));
    show("Register B", service.register("B", "Workshop", 16, 50));
    show("Register C", service.register("C", "Lecture", 12, 30));
    show("Duplicate A", service.register("A", "Duplicate", 1, 1));
    show("Invalid D", service.register("D", "Invalid", 0, 1));
    show("Reserve A", service.reserve("A", 12));
    show("Reserve B", service.reserve("B", 8));
    show("Over capacity", service.reserve("A", 24));
    show("Unknown", service.reserve("X", 1));
    show("Negative", service.reserve("B", -1));
    show("Release A", service.release("A", 3));
    show("Over release", service.release("B", 16));
    service.printReport();
}
main();
