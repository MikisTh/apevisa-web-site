export function cleanDoc(v){
return (v||'').replace(/[^0-9]/g,'')
}


export function isValidCPF(cpf){
const s = cleanDoc(cpf)
if(!s || s.length !== 11) return false
// invalid same digits
if(/^([0-9])\1+$/.test(s)) return false
const calc = (t)=>{
let sum=0, i
for(i=0;i<t;i++) sum += parseInt(s.charAt(i)) * (t+1-i)
const r = (sum*10) % 11
return r===10?0:r
}
return calc(9) === parseInt(s.charAt(9)) && calc(10) === parseInt(s.charAt(10))
}


export function isValidCNPJ(v){
const s = cleanDoc(v)
if(!s || s.length !== 14) return false
// basic invalid
if(/^([0-9])\1+$/.test(s)) return false
const calc = (pos)=>{
let numbers = s.slice(0,pos), digits = s.slice(pos), sum=0, posMax = pos-7
let i = numbers.length - 1, j=0
for(;i >=0;i--){
sum += parseInt(numbers.charAt(numbers.length-1-i)) * (2 + j)
j = (j+1) % 8
}
const res = sum % 11 < 2 ? 0 : 11 - (sum % 11)
return res
}
return calc(12) === parseInt(s.charAt(12)) && calc(13) === parseInt(s.charAt(13))
}


export function passwordStrength(p){
if(!p) return 0
let score = 0
if(p.length >= 8) score++
if(/[A-Z]/.test(p)) score++
if(/[0-9]/.test(p)) score++
if(/[^A-Za-z0-9]/.test(p)) score++
return score // 0..4
}