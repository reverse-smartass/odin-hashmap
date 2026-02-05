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
      const data = this.entries();
      this.clear(false);
      this.#capacity *= 2;
      for (let i = 0; i < data.length; i++) {
        this.set(data[i].key, data[i].value, false);
      }
    }
  }

  hash(key) {
    let k = key + "";
    let value = 0;
    let primenumber = 17;
    for (let i = 0; i < k.length; i++) {
      value = ((value + k.charCodeAt(i)) * primenumber) % this.#capacity;
    }
    return value;
  }

  set(key, value, adjust) {
    if(adjust){
      this.adjust();
    }
    let k = key + "";
    let bucket = this.#map[this.hash(k)];
    let res = bucket.containsKey(k);
    if (res.result) {
      bucket.remove(res.index);
      this.length--;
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
    let i = this.hash(k);
    bucket = this.#map[i];
    res = bucket.containsKey(k);
    if (res) {
      return { result: res.result, listindex: res.index, mapindex: i};
    }

    return { result: res.result, listindex: undefined, mapindex: undefined };
  }

  remove(key) {
    let k = key + "";
    let has = this.has(k);
    if (has.result) {
      this.#map[has.mapindex].remove(has.listindex);
      this.#length -= 1;
      return true;
    }
    return false;
  }

  clear(capacityreset) {
    this.#map = [];
    this.#length = 0;
    if (capacityreset) {
      this.#capacity = 16;
    }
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
