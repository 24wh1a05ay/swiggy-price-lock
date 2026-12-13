// Service boundary. MCP is NOT connected: implement these methods with the official
// competition MCP tools (via a small backend), then change `provider`.
import {restaurants,meals,coupons} from '../data/demo';
const mock={getRestaurants:async()=>restaurants,getMenu:async()=>meals,getOffers:async()=>coupons,
 placeOrder:async o=>({...o,id:'DEMO-'+Date.now().toString().slice(-6)})};
const provider=mock;
export default provider;
