const { arabaStogu } = require('./arabaStogu.js');

const countStock = require('./index.js');
// const countStock = require('./solution.js');

describe("İstenilen Marka'nın Model Yılına Göre Eldeki Araç Sayısı Testleri", () => {
  const result = countStock(arabaStogu, 'Hyundai');
  const funcStr = countStock.toString().replaceAll(' ', '');

  test('Fonksiyonun dönüş değeri obje mı?', () => {
    expect(typeof result).toBe('object');
    expect(Array.isArray(result)).not.toBe(true); //Nesne olmalı, Array değil
  });

  test('Araba sayılarını yıllara göre depolamak için boş nesne yaratılmış mı?', () => {
    expect(funcStr.includes('={}')).toBe(true);
  });

  test('Volvo Kurallarına dikkat edilmiş mi?  Markalara göre filtrelemek için .filter() metodu kullanılmış mı?', () => {
    expect(funcStr.includes('.filter(')).toBe(true);
  });

  test('Volvo Kurallarına dikkat edilmiş mi? .forEach() metodu ile döngü kullanılmış mı?', () => {
    expect(funcStr.includes('.forEach(')).toBe(true);
  });

  test('Volvo Kurallarına dikkat edilmiş mi? Metodlara gönderilen fonksiyonlar arrow function olarak yazılmış mı?', () => {
    expect(funcStr.includes('=>')).toBe(true);
  });

  test('Hyundai markası için doğru sonucu dönüyor mu?', () => {
    expect(result).toEqual({
      2005: 1,
      2007: 1,
      2009: 1,
      2010: 2,
      2012: 3,
      2014: 3,
      2015: 4,
      2016: 5,
      2017: 1,
      2018: 2,
      2019: 4,
    });
  });
});
