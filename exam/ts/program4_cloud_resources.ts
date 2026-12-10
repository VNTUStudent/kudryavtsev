class Resource {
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
    private items: Map<string, Resource>;
    constructor() {
        this.items = new Map<string, Resource>();
    }
    add(record: Resource) {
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
class AllocationService {
    private store: Store;
    constructor(store: Store) {
        this.store = store;
    }
    register(code: string, name: string, capacity: number, rate: number) {
        if (!code || !name || capacity <= 0 || rate < 0) {
            return false;
        }
        return this.store.add(new Resource(code, name, capacity, rate));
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
        const result: Resource[] = [];
        for (const record of this.store.all()) {
            if (record.used > 0) {
                result.push(record);
            }
        }
        return result;
    }
    expensive(minimum: number) {
        const result: Resource[] = [];
        for (const record of this.store.all()) {
            if (record.rate >= minimum) {
                result.push(record);
            }
        }
        return result;
    }
    busiest() {
        let best: Resource | null = null;
        for (const record of this.store.all()) {
            if (best === null || record.used > best.used) {
                best = record;
            }
        }
        return best;
    }
    special() {
        let units = 0;
        for (const record of this.store.all()) {
            const available = record.available();
            if (record.rate === 0) {
                units += available;
            } else {
                const affordable = Math.floor(50 / record.rate);
                units += Math.min(available, affordable);
            }
        }
        return units;
    }
    printReport() {
        console.log("REPORT: Cloud allocation");
        for (const record of this.store.all()) {
            console.log(record.code, record.name, record.used,
                record.available(), record.charge());
        }
        console.log("Total charge:", this.totalCharge());
        console.log("Available:", this.totalAvailable());
        console.log("Active:", this.active().length);
        console.log("Rate >= 8:", this.expensive(8).length);
        console.log("Affordable units:", this.special());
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
    const service = new AllocationService(store);
    show("Register A", service.register("A", "Compute", 32, 15));
    show("Register B", service.register("B", "Storage", 40, 8));
    show("Register C", service.register("C", "Network", 20, 5));
    show("Duplicate A", service.register("A", "Duplicate", 1, 1));
    show("Invalid D", service.register("D", "Invalid", 0, 1));
    show("Reserve A", service.reserve("A", 18));
    show("Reserve B", service.reserve("B", 12));
    show("Over capacity", service.reserve("A", 32));
    show("Unknown", service.reserve("X", 1));
    show("Negative", service.reserve("B", -1));
    show("Release A", service.release("A", 5));
    show("Over release", service.release("B", 40));
    service.printReport();
}
main();
