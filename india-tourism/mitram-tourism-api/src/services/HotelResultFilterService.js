require("../logNginx");
const { Readable } = require('node:stream');
class HotelResultFilterService{
    constructor(){
        this.errorMsg = "Hotelresults not found";
       
    }
    //Prepare a json with only required parameter for hotel search
    async prepareHotelDetails(hotelSearchResult)
       {
        const newHotelResult = [];
        try{
                //console.log('hotelSearchResult is...',hotelSearchResult)
            console.log('hotel filter results')
                let result_hotels = hotelSearchResult.hotels;
                console.log('hotel search result is....', result_hotels);
               if(result_hotels && result_hotels.length>0)
               {
                    const updatedHotels = await Promise.all(
                        result_hotels.map(async (hotelResult) => {
                            console.log('hotelResult is...',hotelResult)
                                let hotelRoomsAndPrices = await 
                                        this.getRoomsAndOffersByHotelId(hotelSearchResult.data,
                                    hotelResult.id);
                                 if(hotelRoomsAndPrices && hotelRoomsAndPrices.length > 0)
                                 {
                                    let roomcount = hotelRoomsAndPrices.length;
                                     return  {...hotelResult,hotelRoomsAndPrices,roomcount } ; 
                                 }
                            })
                            
                        );
                        console.log('new Hotel result....',updatedHotels);          
                            return updatedHotels;
               
            }
           
        }
        catch(err){
            console.log(err.stack);
             logNginx(err.stack);
        }
         return [];
       }

    async getRoomsAndOffersByHotelId(hotelSearchResultData,hotel_id)
    {
        if (!hotel_id || !Array.isArray(hotelSearchResultData)) {
            return [];
        }
        // 2. Filter items lazily as they flow through
            let hotelRoomsAndPrices = hotelSearchResultData.filter((hotelInfo) => 
                    // Check filter criteria
                    hotel_id && hotel_id === hotelInfo.hotelId
                                   
            ).flatMap((hotelInfo) =>hotelInfo.roomTypes);
            console.log('rooms for hotel id  is ',hotel_id,hotelRoomsAndPrices);
           return hotelRoomsAndPrices;
    }
   
       

}
module.exports = HotelResultFilterService
