let array=[1,2,3,4,5,]
let newarray=[]
for(let i=0;i<array.length;i++){
    if(array[i]%2==0){
        newarray.push("even");
    }else{
        newarray.push(array[i]);

    }
      }  
    console.log(newarray)

