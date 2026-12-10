class Product {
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
    private items: Map<string, Product>;
    constructor() {
        this.items = new Map<string, Product>();
    }
    add(record: Product) {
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
class OrderService {
    private store: Store;
    constructor(store: Store) {
        this.store = store;
    }
    register(code: string, name: string, capacity: number, rate: number) {
        if (!code || !name || capacity <= 0 || rate < 0) {
            return false;
        }
        return this.store.add(new Product(code, name, capacity, rate));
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
        const result: Product[] = [];
        for (const record of this.store.all()) {
            if (record.used > 0) {
                result.push(record);
            }
        }
        return result;
    }
    expensive(minimum: number) {
        const result: Product[] = [];
        for (const record of this.store.all()) {
            if (record.rate >= minimum) {
                result.push(record);
            }
        }
        return result;
    }
    busiest() {
        let best: Product | null = null;
        for (const record of this.store.all()) {
            if (best === null || record.used > best.used) {
                best = record;
            }
        }
        return best;
    }
    special() {
        let needed = 0;
        for (const record of this.store.all()) {
            const remaining = record.available();
            if (remaining < 15) {
                needed += 15 - remaining;
            }
        }
        return needed;
    }
    printReport() {
        console.log("REPORT: Warehouse orders");
        for (const record of this.store.all()) {
            console.log(record.code, record.name, record.used,
                record.available(), record.charge());
        }
        console.log("Total charge:", this.totalCharge());
        console.log("Available:", this.totalAvailable());
        console.log("Active:", this.active().length);
        console.log("Rate >= 40:", this.expensive(40).length);
        console.log("Restock units:", this.special());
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
    const service = new OrderService(store);
    show("Register A", service.register("A", "Monitor", 18, 120));
    show("Register B", service.register("B", "Keyboard", 25, 40));
    show("Register C", service.register("C", "Mouse", 30, 20));
    show("Duplicate A", service.register("A", "Duplicate", 1, 1));
    show("Invalid D", service.register("D", "Invalid", 0, 1));
    show("Reserve A", service.reserve("A", 10));
    show("Reserve B", service.reserve("B", 7));
    show("Over capacity", service.reserve("A", 18));
    show("Unknown", service.reserve("X", 1));
    show("Negative", service.reserve("B", -1));
    show("Release A", service.release("A", 4));
    show("Over release", service.release("B", 25));
    service.printReport();
}
main();
