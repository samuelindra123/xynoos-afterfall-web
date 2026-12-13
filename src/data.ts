export const photos = [
 ['FieldRC2','Kerja bersama di kamp'], ['WaterRC2','Menimba air sumur'], ['FireRC2','Menyiapkan dapur'], ['BagRC2','Memasang kapak'], ['PartnerRC2','Tugas partner DUO'], ['ShopRC2','Koleksi offline']
] as const
export const versions = [
 ['0.9.0','Afterfall','Bertahan hidup di lembah dan dirikan permukiman pertama.'],
 ['0.10.0','Reborn','Perjalanan antarkota, perdagangan, dan pemulihan relai.'],
 ['0.11.0','Immersion','Pintu beranimasi, penyelamatan Mira, pakaian, dan jaringan manual.'],
 ['1.0.0-rc.1','Release Candidate','Masakan tetap tersimpan. Kerjakan beberapa dapur sekaligus, ajak partner NPC, tingkatkan alat dan bangun balai kota.'],
 ['1.0.0-rc.2','The Living Wilderness','Tambahkan pengolahan air dengan wadah, tahapan memasak, delapan gerakan kerja baru, tugas lapangan partner DUO, upgrade per fasilitas, jurnal dan Redeem Center.']
]
export const builds = [
 ['Linux', 'x86-64 · ZIP · 150 MiB', 'Afterfall-RC2-Linux-x64.zip'],
 ['Windows', 'x86-64 · ZIP · 160 MiB', 'Afterfall-RC2-Windows-x64.zip'],
 ['Android', 'ARMv7 + ARM64 · APK · 170 MiB', 'Afterfall-RC2-Android.apk']
]
export const tag = 'v1.0.0-rc.2'
export const releases = 'https://github.com/samuelindra123/xynoos-afterfall-web/releases/'
export const release = releases + 'download/' + tag + '/'

export const redeemCodes = [
 ['LEMBAH-271884', '300 XC'],
 ['RIMBA-EMAS', '125 XC, 4 beri dan 2 takaran air bersih'],
 ['SENJA-XYNOOS', 'Hak membangun Lentera senja'],
 ['ARUNA-DAWN', 'Kostum Aurora']
] as const
