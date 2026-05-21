const fs = require('fs');
const path = require('path');

class MockQueryBuilder {
  constructor(tableName) {
    this.tableName = tableName;
    this.filePath = path.join(__dirname, '..', 'mock', `${tableName}.json`);
    
    this.filters = [];
    this.selectFields = '*';
    this.isSingle = false;
    this.rangeRange = null;
    this.orderParams = null;
    this.orCondition = null;
    this.limitCount = null;
    this.inConditions = {};
    
    this.action = 'select'; // 'select', 'insert', 'update', 'delete'
    this.dataToInsertOrUpdate = null;
  }
  
  select(fields, options) {
    this.action = 'select';
    this.selectFields = fields || '*';
    this.countOption = options?.count || null;
    return this;
  }
  
  insert(data) {
    this.action = 'insert';
    this.dataToInsertOrUpdate = data;
    return this;
  }
  
  update(data) {
    this.action = 'update';
    this.dataToInsertOrUpdate = data;
    return this;
  }
  
  delete() {
    this.action = 'delete';
    return this;
  }
  
  eq(field, value) {
    this.filters.push(item => {
      if (item[field] === undefined) return false;
      return String(item[field]) === String(value);
    });
    return this;
  }
  
  neq(field, value) {
    this.filters.push(item => {
      if (item[field] === undefined) return true;
      return String(item[field]) !== String(value);
    });
    return this;
  }
  
  gte(field, value) {
    this.filters.push(item => {
      if (item[field] === undefined) return false;
      return Number(item[field]) >= Number(value);
    });
    return this;
  }
  
  lte(field, value) {
    this.filters.push(item => {
      if (item[field] === undefined) return false;
      return Number(item[field]) <= Number(value);
    });
    return this;
  }
  
  gt(field, value) {
    this.filters.push(item => {
      if (item[field] === undefined) return false;
      return Number(item[field]) > Number(value);
    });
    return this;
  }
  
  lt(field, value) {
    this.filters.push(item => {
      if (item[field] === undefined) return false;
      return Number(item[field]) < Number(value);
    });
    return this;
  }
  
  in(field, valuesArray) {
    this.filters.push(item => {
      if (item[field] === undefined) return false;
      return valuesArray.map(String).includes(String(item[field]));
    });
    return this;
  }
  
  or(pattern) {
    this.orCondition = pattern;
    return this;
  }
  
  single() {
    this.isSingle = true;
    return this;
  }
  
  range(from, to) {
    this.rangeRange = { from, to };
    return this;
  }
  
  order(field, options) {
    this.orderParams = { field, ascending: options?.ascending !== false };
    return this;
  }
  
  limit(limitVal) {
    this.limitCount = limitVal;
    return this;
  }
  
  readData() {
    if (!fs.existsSync(this.filePath)) {
      // Create empty file if not exists
      this.writeData([]);
      return [];
    }
    try {
      return JSON.parse(fs.readFileSync(this.filePath, 'utf8'));
    } catch (err) {
      console.error(`Error reading mock file ${this.filePath}:`, err);
      return [];
    }
  }
  
  writeData(data) {
    try {
      const mockDir = path.dirname(this.filePath);
      if (!fs.existsSync(mockDir)) {
        fs.mkdirSync(mockDir, { recursive: true });
      }
      fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
    } catch (err) {
      console.error(`Error writing mock file ${this.filePath}:`, err);
    }
  }
  
  async execute() {
    let items = this.readData();
    let count = null;
    
    const readTable = (name) => {
      const p = path.join(__dirname, '..', 'mock', `${name}.json`);
      if (!fs.existsSync(p)) return [];
      try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return []; }
    };
    
    if (this.action === 'select') {
      // Apply filters
      for (const filterFn of this.filters) {
        items = items.filter(filterFn);
      }
      
      // Apply OR condition (e.g. name.ilike.%search%,email.ilike.%search%)
      if (this.orCondition) {
        items = items.filter(item => {
          const parts = this.orCondition.split(',');
          return parts.some(part => {
            const match = part.match(/^([\w_]+)\.ilike\.(.+)$/);
            if (match) {
              const field = match[1];
              const val = match[2].replace(/%/g, '').toLowerCase();
              return item[field] && String(item[field]).toLowerCase().includes(val);
            }
            return false;
          });
        });
      }
      
      // Resolve joins dynamically
      items = items.map(item => {
        const copied = JSON.parse(JSON.stringify(item));
        
        if (this.tableName === 'products') {
          const users = readTable('users');
          copied.farmer = users.find(u => u.id === copied.farmer_id) || null;
        } else if (this.tableName === 'orders') {
          const users = readTable('users');
          const orderItems = readTable('order_items');
          const products = readTable('products');
          
          copied.buyer = users.find(u => u.id === copied.buyer_id) || null;
          copied.farmer = users.find(u => u.id === copied.farmer_id) || null;
          copied.order_items = orderItems.filter(oi => oi.order_id === copied.id).map(oi => {
            const prod = products.find(p => p.id === oi.product_id) || null;
            if (prod) {
              prod.farmer = users.find(u => u.id === prod.farmer_id) || null;
            }
            return { ...oi, product: prod };
          });
        } else if (this.tableName === 'cart_items') {
          const products = readTable('products');
          const users = readTable('users');
          const prod = products.find(p => p.id === copied.product_id) || null;
          if (prod) {
            prod.farmer = users.find(u => u.id === prod.farmer_id) || null;
          }
          copied.product = prod;
        } else if (this.tableName === 'order_items') {
          const products = readTable('products');
          copied.product = products.find(p => p.id === copied.product_id) || null;
        } else if (this.tableName === 'subscriptions') {
          const products = readTable('products');
          const users = readTable('users');
          const prod = products.find(p => p.id === copied.product_id) || null;
          if (prod) {
            prod.farmer = users.find(u => u.id === prod.farmer_id) || null;
          }
          copied.product = prod;
          copied.buyer = users.find(u => u.id === copied.buyer_id) || null;
        } else if (this.tableName === 'reviews') {
          const users = readTable('users');
          const products = readTable('products');
          
          copied.buyer = users.find(u => u.id === copied.buyer_id) || null;
          const prod = products.find(p => p.id === copied.product_id) || null;
          if (prod) {
            prod.farmer = users.find(u => u.id === prod.farmer_id) || null;
          }
          copied.product = prod;
        }
        
        return copied;
      });
      
      count = items.length;
      
      // Apply sorting
      if (this.orderParams) {
        const { field, ascending } = this.orderParams;
        items.sort((a, b) => {
          let valA = a[field];
          let valB = b[field];
          if (valA === undefined) return 1;
          if (valB === undefined) return -1;
          if (typeof valA === 'string') {
            return ascending ? valA.localeCompare(valB) : valB.localeCompare(valA);
          }
          return ascending ? valA - valB : valB - valA;
        });
      }
      
      // Apply range (pagination)
      if (this.rangeRange) {
        const { from, to } = this.rangeRange;
        items = items.slice(from, to + 1);
      }
      
      // Apply limit
      if (this.limitCount !== null) {
        items = items.slice(0, this.limitCount);
      }
      
      if (this.isSingle) {
        if (items.length === 0) {
          return { data: null, error: new Error("Row not found"), count: 0 };
        }
        return { data: items[0], error: null, count: 1 };
      }
      
      return { data: items, error: null, count };
    }
    
    if (this.action === 'insert') {
      const isArray = Array.isArray(this.dataToInsertOrUpdate);
      const dataToInsert = isArray ? this.dataToInsertOrUpdate : [this.dataToInsertOrUpdate];
      
      const inserted = dataToInsert.map(row => {
        const newRow = {
          id: row.id || `${this.tableName.slice(0, -1)}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          ...row
        };
        items.push(newRow);
        return newRow;
      });
      
      this.writeData(items);
      
      if (this.isSingle || !isArray) {
        return { data: inserted[0], error: null };
      }
      return { data: inserted, error: null };
    }
    
    if (this.action === 'update') {
      const updated = [];
      
      items = items.map(item => {
        let matches = true;
        for (const filterFn of this.filters) {
          if (!filterFn(item)) {
            matches = false;
            break;
          }
        }
        
        if (matches) {
          const updatedItem = {
            ...item,
            ...this.dataToInsertOrUpdate,
            updated_at: new Date().toISOString()
          };
          updated.push(updatedItem);
          return updatedItem;
        }
        
        return item;
      });
      
      this.writeData(items);
      
      if (this.isSingle) {
        if (updated.length === 0) {
          return { data: null, error: new Error("Row not found") };
        }
        return { data: updated[0], error: null };
      }
      return { data: updated, error: null };
    }
    
    if (this.action === 'delete') {
      const beforeCount = items.length;
      items = items.filter(item => {
        let matches = true;
        for (const filterFn of this.filters) {
          if (!filterFn(item)) {
            matches = false;
            break;
          }
        }
        return !matches; // Delete item if it matches filters
      });
      
      this.writeData(items);
      return { data: null, error: null, count: beforeCount - items.length };
    }
    
    return { data: null, error: new Error("Unsupported action") };
  }
  
  then(onFulfilled, onRejected) {
    return this.execute().then(onFulfilled, onRejected);
  }
}

class MockStorageBucket {
  async upload(filePath, buffer, options) {
    return { data: { path: filePath }, error: null };
  }
  
  getPublicUrl(filePath) {
    return { data: { publicUrl: `/uploads/${filePath}` } };
  }
  
  async remove(filePaths) {
    return { data: filePaths, error: null };
  }
}

class MockStorage {
  from(bucketName) {
    return new MockStorageBucket();
  }
}

class MockSupabaseClient {
  constructor() {
    this.storage = new MockStorage();
  }
  
  from(tableName) {
    return new MockQueryBuilder(tableName);
  }
}

const supabase = new MockSupabaseClient();
const supabaseAdmin = new MockSupabaseClient();

module.exports = { supabase, supabaseAdmin };
