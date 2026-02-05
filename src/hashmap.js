import { linkedlist } from "./linkedlist";
import { node } from "./node";

export class hashmap {
  #map;
  #length;
  #capacity;
  #factor;

  constructor() {
    this.#map = [];
    this.#length = 0;
    this.#capacity = 16;
    this.#factor = 0.75;
    for (let i = 0; i < this.#capacity; i++) {
      this.#map[i] = new linkedlist();
    }
  }

  adjust() {
    if (this.#length > this.#capacity * this.#factor) {
      const n = this.#capacity;
      this.#capacity *= 2;
      for (let i = n; i < this.#capacity; i++) {
        this.#map[i] = new linkedlist();
      }
    }
  }

  hash(key) {
    let k = key + "";
    let value = 0;
    for (let i = 0; i < k.length; i++) {
      value += (value + k.charCodeAt(i)) % this.#capacity;
    }
    return value;
  }

  set(key, value) {
    let k = key + "";
    let bucket = this.#map[this.hash(k)];
    let res = bucket.containsKey(k);
    if (res.result) {
      bucket.remove(res.index);
    }
    bucket.append(new node({ key: k, value }));
    this.#length++;
  }

  get(key) {
    let k = key + "";
    let bucket = this.#map[this.hash(key)];
    let res = bucket.containsKey(key);
    if (res.result) {
      return bucket.valueAt(res.index).value;
    } else {
      return null;
    }
  }

  has(key) {
    let k = key + "";
    let bucket;
    let res;
    for (let i = 0; i < this.#capacity; i++) {
      bucket = this.#map[i];
      res = bucket.containsKey(k);
      if (res) {
        return { result: res.result, listindex: res.index, mapindex: i };
      }
    }
    return { result: res.result, listindex: undefined, mapindex: undefined };
  }

  remove(key) {
    let k = key + "";
    let has = this.has(k);
    if (has.result) {
      this.#map[has.mapindex].remove(has.listindex);
      return true;
    }
    return false;
  }
  clear() {
    this.#map = [];
    this.#length = 0;
    this.#capacity = 16;
    for (let i = 0; i < this.#capacity; i++) {
      this.#map[i] = new linkedlist();
    }
  }

  length() {
    return this.#length;
  }

  entries() {
    let list = [];
    for (let index = 0; index < this.#capacity; index++) {
      const innerlinkedlistentries = this.#map[index].entries();
      list.push(...innerlinkedlistentries);
    }
    return list;
  }

  entriesAttribute(attribute) {
    let list = [];
    for (let index = 0; index < this.#capacity; index++) {
      const innerlinkedlistentries =
        this.#map[index].entriesAttribute(attribute);
      list.push(...innerlinkedlistentries);
    }
    return list;
  }

  keys() {
    return this.entriesAttribute("key");
  }

  values() {
    return this.entriesAttribute("value");
  }
}
