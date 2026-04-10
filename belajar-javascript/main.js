// alert('Hello You') // menampilkan pop-up

// prompt('masukkan usia anda') // klo di website muncul pop-up dan harus diisi data oleh user

// var usia = 30 // var namaVariable = nilaiVariable
// const x = 1 // nilai tidak bisa diubah
// let y = 2 // nilai bisa diubah

// const usia = 30 | let usia = 40
// usia = 35
// --- hasilnya akan menunjukkan error karena nilai const, jika menggunakan let maka usia nilainya bisa berubah menjadi 35 ---
// console.log('helo helo usia kamu adalah ' + usia) // masuk ke dalam bagian console saat membuka inspect

// contoh
// let usia = prompt('berapa usia anda?')
// alert('usia anda adalah ' + usia)

// tipedata
// let nama = 'moss' //string
// let usia = 30 //int
// let tinggiBadan = 185.8 //double atau float
// let beratBadan
// let pacar = null //null tu kosong

// beratBadan = 75

// if(pacar == null){
//     pacar ='belum punya'
// }else{
//     pacar = 'sudah punya'
// }

// switch(pacar){
//     case 1:
//         pacar = 'punya 1'
//     break
//     case 2:
//         pacar ="punya 2"
//     break
//     default:
//         pacar ="gapunya"
//     break
// }

// alert(`nama saya ${nama} usia saya ${usia} tinggi saya ${tinggiBadan}cm berat saya ${beratBadan}kg pacar sih ${pacar}`) //pake back quote yang ` ` jangan ' '
// // alert('nama anda adalah ' + nama + ' dan usia anda adalah ' + usia) 


// let saldoAwal = 5000000
// let saldoTambahan = 80000
// const hutang = 25000
// const saldoAkhir = saldoAwal + saldoTambahan - hutang

// alert(`saldo awal berjumlah Rp. ${saldoAwal} saya akan tambah sejumlah Rp. ${saldoTambahan} tetapi ada juga hutang sebesar Rp.${hutang} sehingga totalnya Rp. ${saldoAkhir}`)


// let namaGuru = ['agus', 'budi', 'yanto', 'saipul']
// namaGuru.push('dea', 'fikri') //bikin yang didalemnya jadi dluan dikeluarin
// namaGuru.shift()
// namaGuru.pop() 
// alert(namaGuru[2, 0, 1]) //semua array dimulai dari 0 1 2

// // bisa juga
// let namaGuru = []
// namaGuru[0] = 'dea'
// namaGuru[1] = 'agus'
// namaGuru.pop
// alert(namaGuru)

// // coba looping
// const namaGuru = [agus, syaiful, toni]
// console.log(namaGuru)
// console.log(namaGuru.length)

// for(let i = 0; i < namaGuru.length; i++){
//     console.log(namaGuru[i])
// }

// let i = 0
// do{
//     i++
//     console.log('helo')
// }while(i < 10)



// // prompt untuk mengetahui saldo akhir dari yang diinputkan
// let saldoAwal = 100000
// alert(`saldo awal berjumlah ${saldoAwal}`) //tampil saldo awal
// let saldoTambahan = confirm('apakah ingin menambahkan saldo lagi?') //minta konfirmasi
// if(saldoTambahan){
//     let total = prompt('masukkan jumlah saldo yang ingin ditambahkan') //buat minta input jumlah
//     total = parseFloat(total) //buat konversi input ke angka dan sudah valid

// if (!isNaN(total) && total > 0){ 
//     //NaN = not-a-number yang menjelaskan klo bukan angka maka akan menjadi true, klo angka menjadi false. hal ini untuk memastikan 'total' adalah angka atau bisa dikoneversi ke angka
//     //bacanya --> jika total adalah sebuah angka dan bisa dikonversi sebagai angka DAN total lebih dari 0
    
//     saldoAwal += total //buat tambahin saldo --> bacanya 'saldoAwal' ditambahkan dengan 'total'
//     alert(`saldo berhasul ditambahkan, total saldo sekarang Rp.${saldoAwal}`)
//     }else{
//     alert('input tidak valid, saldo tidak berubah')
//     }
// }else{
//     alert('baik terima kasih')
// }

// // nentuin hari dan tanggal saat ini
// const day = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu']
// const d = new Date()
// let hari = day[d.getDay()]
// let tanggal = new Date().getDate()
// alert(`hari ini adalah hari ${hari} tanggal ${tanggal}`)
// // -- dah jadi yang ini --



document.title = 'agus' //buat ngeganti nama title dari .html
// document.body //untuk memanggil dokumen dalam body .html
// const body = document.body //biar klo manggil body ga harus document.body

// body.append("hello world") //buat nunjukkin di web
// const h1 = document.createElement('h1') //create element buat ngebuat elemen seperti html contoh disini seperti <h></h>
// h1.textContent = "beuh h1 ni" //memberikan content --> klo di create element hanya membuat <h1></h1> disini adalah isinya jadi <h1>beuh h1 ni</h1>
// body.append(h1)

// const namaSaya = document.createElement('p') //ngebuat elemen <p></P>
// namaSaya.innerHTML = "<marquee>kiwkiw</marquee>" //tulisan DAPAT bergerak karena efek marquee dan .innerHTMl yang bisa menjalankan kodenya
// body.append(namaSaya)

// const namaAnda = document.createElement ('b') //ngebuat elemen <b></b>
// namaAnda.innerText = "<marquee>tomi</marquee>" //tulisan ini TIDAK DAPAT bergerak seperti diatas karena hanya sebuah text, harus butuh HTML sehingga .innerText harus diubah menjadi .innerHTML
// body.append(namaAnda)




//DOM

// const btn1 = document.getElementById('btn1')
// const btn2 = document.getElementById('btn2')
// const body = document.body

// const deafultText = "klik saya 1"
// btn1.textContent = deafultText


// btn1.style.border = "none" //untuk menghilangkan border
// btn1.style.padding = '8px'
// btn1.style.fontSize = '24px'
// btn1.style.background = 'tomato'

// const deafultText2 = "klik saya 2"
// btn2.textContent = deafultText2

// btn2.style.border = "none"
// btn2.style.padding = '8px'
// btn2.style.fontSize = '24px'
// btn2.style.background = 'green'

// function clickButton(){
//     btn1.style.background = 'aqua'
//     const btn1text = document.createElement('p')
//     btn1text.textContent = 'halo halo bandung'
//     body.append(btn1text)
// }

// function mouseHover(){
//     btn1.innerText = 'kiwkiw'
// }

// function mouseOutHover(){
//     btn1.textContent = deafultText
// }

// //utk btn2 klo mousenya keluar hover ubah warna text dari btn1
// function mouseHover2(){
//     btn2.innerText = 'coba dlu'
// }

// function mouseOutHover2 (){
//     btn2.textContent = deafultText2
// }








// array

// const arraySaya = ['😊', '😂', '🤣', '😁', '😒'] //hitungannya selalu mulai dari 0, 1, 2
// const gigi = arraySaya.includes('😁') //utk mengetahui apakah ada valuenya dalam array

// if(gigi)  {
//     const posisiGigi = arraySaya.indexOf('😁') //untuk mengetahui dimana value berada dalam array 
//     console.log(`emot itu ada dalam array di posisi index ke ${posisiGigi}`) 
//     const indexBefore = posisiGigi - 1
//     const indexAfter = posisiGigi + 1
//     const before = arraySaya[indexBefore]
//     const after = arraySaya[indexAfter]
//     console.log(`emot sebelum gigi adalah ${before}`)
//     console.log(`emot setelah gigi adalah ${after}`)

//     const emotAwal = arraySaya.shift()
//     console.log(`emot awal adalah emot ${emotAwal}`)
//     const emotAkhir = arraySaya[arraySaya.length - 1]
//      console.log(`emot terakhir adalah emot ${emotAkhir}`)

// } else{
//     console.log ('emang ada?')
// }

// const arrayKamu = []
// arrayKamu [0] ='aih'
// arrayKamu [1] ='walawe'
// arrayKamu [2] ='beuh'

// const arrayKita = new Array()
// arrayKita[3] = 'kelas'

// const arraySaya = ['🍇', '🍉', '🍌', '🍎', '🥭']
// // arraySaya ['semangka'] = '🍉'
// // arraySaya ['anggur'] = '🍇' 
// // console.log(arraySaya['semangka']) //buat memanggil list array

// const newArraySaya = arraySaya

// newArraySaya[0] = '👌'

// console.log({arraySaya})
// console.log({newArraySaya})

// const arraySaya = ['🍉', 10, {tomato: true}, ['eat', 'food']]

// console.log(arraySaya[3][1]) //kalau mau ambil array dalam array maka tambahkan [] dibelakangnya 

// const arraySaya = ['🥭', '🍉', '🍇']
// const arrayKamu = ['🍎', '🍌']
// const mergeArray = arraySaya.concat(arrayKamu) //untuk menggabung kedua array

// for(list of mergeArray) console.log(list) //untuk menglist array yang tadi
// mergeArray.map((value, index) => console.log (value, index)) //buat ngelist array dengan penomorannya 

// const datas = [
//     {
//         name: 'joni',
//         job: 'nganggur',
//         age: '22'
//     },
//     {
//         name: 'toni',
//         job: 'mahasiswa',
//         age: '20'
//     },
//     {
//         name: 'doni',
//         job: 'magang',
//         age: '21'
//     },
//     {
//         name: 'roni',
//         job: 'toko bangunan',
//         age: '25'
//     }
// ]

// datas.map((values, index) => {
//     console.log(values.name, index.job) //maka hanya akan menunjukkan nama saja
// })

// datas.sort((a, b) => b.age - a.age) //untuk mensortir data, disini contoh berdasarkan umur
// .map((values) => {
//     console.log(values.name) //maka hanya akan menunjukkan nama saja
// })

// datas.filter((x) => x.age > 22) //untuk memfilter data, disini contoh berdasarkan umur
// .map((values) => {
//     console.log(values.name) //maka hanya akan menunjukkan nama saja
// })

// //bisa digabung
// datas.sort((a, b) => b.age - a.age)
// .filter((x) => x.age > 22) 
// .map((values) => {
//     console.log(values.name)
// }) //dari sini akan ditunjukkan datanya, disortir, dan difilter






// function addName(fullname){
//     return fullname
// }

// alert(addName('agus sugus'))
// //maka akan dipanggil

// function addName(firstname, lastname){
//     console.log('nama depan: ', firstname)
//     console.log('nama marga: ', lastname)
// }

// addName('agus sugus', 'maknyus')
// //maka akan dipanggil keduanya tetapi masih dipisahkan antara nama depan dan marga

// function addName(){
//     console.log('nama depan:', arguments[0])
//     console.log('nama marga:', arguments[1])
// }

// addName('agus sugus', 'maknyus')

// function addName(){
//     for (let i = 0; i < argument.length; i++){ //ini buat looping
//         console.log('nama lengkap:', arguments[i])
//     }
// }

// function randomize(){
//     const randomNumber = ~~(Math.random() * 1000)
//     if(randomNumber > 200){
//         console.log('wow lebih dari 200', randomNu)
//     }else{
//         console.log(randomNumber)
//     }
// } //fungsi yang bisa merandom urutan nilai 






// // for(let i = 0; i < 0; i++) //biasa buat looping
// for(let i = 1000; i >= 1 < 0; i++) 
//     if(z%2 !== 0) console.log('data ke - ', i)

// let x = 1
// while(x<=10){
//     if(x%2 !== 0){
//     console.log('data x ke - ', x)
//     x++
// }
// }

// let y = 1
// do{
//     if(y%2 !== 0){
//     console.log('data y ke - ', y)
//     y++
// }while (y <=10)
// }



const namaHero = ['dirot', 'jonson', 'preya', 'natan', 'agus']
for(let hero of namaHero) {
    console.log(hero)
} //bedanya dengan console.log biasa, versi yang ini udh dilist

for(let hero in namaHero) {
    console.log(hero)
} //yg ini jadi index, yg muncul bakalan 0 1 2 dst

namaHero.forEach(hero, index => {
    console.log(hero, index)
}); //bedanya yang ini bisa dimasukkin index