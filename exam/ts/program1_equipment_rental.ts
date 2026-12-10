class Equipment {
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
    private items: Map<string, Equipment>;
    constructor() {
        this.items = new Map<string, Equipment>();
    }
    add(record: Equipment) {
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
class RentalService {
    private store: Store;
    constructor(store: Store) {
        this.store = store;
    }
    register(code: string, name: string, capacity: number, rate: number) {
        if (!code || !name || capacity <= 0 || rate < 0) {
            return false;
        }
        return this.store.add(new Equipment(code, name, capacity, rate));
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
        const result: Equipment[] = [];
        for (const record of this.store.all()) {
            if (record.used > 0) {
                result.push(record);
            }
        }
        return result;
    }
    expensive(minimum: number) {
        const result: Equipment[] = [];
        for (const record of this.store.all()) {
            if (record.rate >= minimum) {
                result.push(record);
            }
        }
        return result;
    }
    busiest() {
        let best: Equipment | null = null;
        for (const record of this.store.all()) {
            if (best === null || record.used > best.used) {
                best = record;
            }
        }
        return best;
    }
    special() {
        let discount = 0;
        for (const record of this.store.all()) {
            if (record.used >= 4) {
                discount += Math.floor(record.charge() / 10);
            }
        }
        return discount;
    }
    printReport() {
        console.log("REPORT: Equipment rental");
        for (const record of this.store.all()) {
            console.log(record.code, record.name, record.used,
                record.available(), record.charge());
        }
        console.log("Total charge:", this.totalCharge());
        console.log("Available:", this.totalAvailable());
        console.log("Active:", this.active().length);
        console.log("Rate >= 20:", this.expensive(20).length);
        console.log("Discount:", this.special());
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
    const service = new RentalService(store);
    show("Register A", service.register("A", "Kayak", 10, 30));
    show("Register B", service.register("B", "Bike", 8, 20));
    show("Register C", service.register("C", "Tent", 6, 10));
    show("Duplicate A", service.register("A", "Duplicate", 1, 1));
    show("Invalid D", service.register("D", "Invalid", 0, 1));
    show("Reserve A", service.reserve("A", 6));
    show("Reserve B", service.reserve("B", 3));
    show("Over capacity", service.reserve("A", 10));
    show("Unknown", service.reserve("X", 1));
    show("Negative", service.reserve("B", -1));
    show("Release A", service.release("A", 2));
    show("Over release", service.release("B", 8));
    service.printReport();
}
main();
