export function getOptionById(optionId){
    let matchingOption

    deliveryOptions.forEach((option)=>{
        if(option.id===optionId){
            matchingOption = option
        }
    })

    return matchingOption || deliveryOptions[0]
}


export const deliveryOptions = [
    {
        id: "1",
        deliveryDate: 7,
        priceCents: 0
    },
    {
        id: '2',
        deliveryDate: 3,
        priceCents: 499
    },
    {
        id: '3',
        deliveryDate: 1,
        priceCents: 999
    }
]