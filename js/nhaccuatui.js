let obj = JSON.parse($response.body);
obj.data.vipExpire= "19.02.2099";
obj.data.isVIP= true;
$done({body: JSON.stringify(obj)});