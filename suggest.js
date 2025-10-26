import * as facecnst from './constants.js';

var OVERALL_RATING;
var IMG_URL;
var IMG_DESC;

window.onload = function(){
	let sParameterName = [];
	var sPageURL = window.location.search.substring(1);
	var sURLVariables = sPageURL.split('&');
	for (var i = 0; i < sURLVariables.length; i++) 
	{
		console.log('@@@1 : '+sURLVariables[i].split('=')[1]);
		sParameterName.push(sURLVariables[i].split('=')[1]);
	}
	if(sParameterName[0]!=null && sParameterName[0].length>0){
		let userPrompt = '';
		let skinType = localStorage.getItem("md1234stype");
		let productName = decodeURIComponent(sParameterName[0]);
		let reqType = decodeURIComponent(sParameterName[1]);
		console.log('Skin Type : '+skinType);
		console.log('Received PArameter : '+productName);
		console.log('Received PArameter2 : '+reqType);
		if(reqType==='MENU_SHOW_INGRED'){
			userPrompt = facecnst.SHOW_INGRED_PROMPT1 +'"'+skinType+'"'+facecnst.SHOW_INGRED_PROMPT2+'"'+productName+'"'+facecnst.SHOW_INGRED_PROMPT3;
		} else {
			userPrompt = facecnst.SHOW_SIMILAR_PROMPT1 +'"'+productName+'"'+ facecnst.SHOW_SIMILAR_PROMPT2+facecnst.SHOW_SIMILAR_PROMPT3+facecnst.SHOW_SIMILAR_PROMPT4+facecnst.SHOW_SIMILAR_PROMPT5+facecnst.SHOW_SIMILAR_PROMPT6+facecnst.SHOW_SIMILAR_PROMPT7+facecnst.SHOW_SIMILAR_PROMPT8+facecnst.SHOW_SIMILAR_PROMPT9;
		}
		console.log('@@@ Prompt : '+userPrompt);
		callAI(userPrompt).then(result => {
			const MENU_SHOW_INGRED = document.getElementById('MENU_SHOW_INGRED');
			const MENU_SHOW_SIMILAR = document.getElementById('MENU_SHOW_SIMILAR');
			const beforeloading = document.getElementById('beforeloading');
			beforeloading.style.display = 'none'; // hide the loading icon
			if(reqType==='MENU_SHOW_INGRED'){
				MENU_SHOW_INGRED.style.display = 'block'; // show the final msg
				console.log('Result from async function:', result); // Handle the result
				let htmltable = convertAIResponseIntoHTMLTable(result.candidates[0].content.parts[0].text);
				console.log("AI Response:",htmltable);
				document.getElementById('productName').innerHTML = productName;
				document.getElementById('overallRating').innerHTML = IMG_DESC;
				document.getElementById('mystars').src = IMG_URL;
				document.getElementById('output').innerHTML = htmltable;
			} else {
				MENU_SHOW_SIMILAR.style.display = 'block'; // show the final msg
				console.log('Result from async function:', result); // Handle the result
				//let htmltable1 = convertJSONtoHTML(result.candidates[0].content.parts[0].text);
				let htmltable1 = convertJSONtoHTML(facecnst.SAMPLE_RESPONE);
				document.getElementById('output1').innerHTML = htmltable1;
			}
			
			
		  });
		
		
	}
};

async function callAI(userPrompt){
	const aiResponse = await getAiResponse(userPrompt);
	return aiResponse;
}



async function getAiResponse(prompt) {
  try {
	let API_URL ;
	let API_KEY ;
	await chrome.storage.local.get(['GEMINI_API_URL']).then((result) => {
    if (result.GEMINI_API_URL !== undefined) {
      console.log('Value retrieved:', result.GEMINI_API_URL);
	  API_URL = result.GEMINI_API_URL;
    } else {
      console.log('No value found for myKey.');
    }
	  })
	  .catch((error) => {
		console.error('Error retrieving data:', error);
	  });
	  
	await chrome.storage.local.get(['GEMINI_API_KEY']).then((result) => {
		if (result.GEMINI_API_KEY !== undefined) {
		  console.log('Value retrieved:', result.GEMINI_API_KEY);
		  API_KEY = result.GEMINI_API_KEY;
		} else {
		  console.log('No value found for myKey.');
		}
	 })
	  .catch((error) => {
		console.error('Error retrieving data:', error);
	  });
	  
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-goog-api-key": `${API_KEY}`,
      },
      body: JSON.stringify({
    "contents": [
      {
        "parts": [
          {
            "text": prompt
          }
        ]
      }
    ]
  }),
    });


    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching AI response:", error);
    return "Error: Could not get a response from the AI.";
  }
}

// Example usage:
async function main() {
  const userPrompt = "Explain how AI works in a few words.";
  const aiResponse = await getAiResponse(userPrompt);
  console.log("AI Response:", aiResponse);
}

/**
 * Parse a csv and colon seperated data recived by LLM and return a html 
 * table contents with color coding of each table row. Where value of 7
 * and greater is consider as good and shown as green. A value of between 
 * 4-7 is consider half and half and shown as Orange color. Any Ingredients
 * with rating below 4 is show as RED.
 *
 * @param {String} csvString - The csvString is list of ingredients with rating.
 * @returns {String} A Html table with rows for each ingredient.
 * @example
 * const result = convertAIResponseIntoHTMLTable('Water:8,Dimethicone:7'); // result will be 
 * <table><thead><tr><th>Ingredients</th><th>Rating</th></tr></thead><tbody>
 * <tr><td>Water</td><td>8</td></tr>
 * <tr><td>Dimethicone</td><td>7</td></tr>
 */
function convertAIResponseIntoHTMLTable(csvString){
	let myhtmlStg = '<table><thead><tr><th>Ingredients</th><th>Rating</th></tr></thead><tbody>';
	let mhhtmlfooter = '</tbody></table>';
	let totalIngredient = 0;
	let totalRating = 0
	const ingredientArray = csvString.split(',');
	ingredientArray.forEach((ingredientWithRating) => {
		console.log('element : '+ingredientWithRating);
		const ingredientValue = ingredientWithRating.split(':');
		console.log('ingredientValue  : '+ingredientValue);
		console.log('length  : '+ingredientValue.length);
		console.log('element : '+Number.isInteger(Number.parseInt(ingredientValue[1])));
		if(ingredientValue.length==2 && Number.isInteger(Number.parseInt(ingredientValue[1]))){
			if(Number.parseInt(ingredientValue[1])>=7){
				myhtmlStg = myhtmlStg + '<tr style="background-color: MediumSeaGreen;">';
			}else if (Number.parseInt(ingredientValue[1])<7 && Number.parseInt(ingredientValue[1])>=4){
				myhtmlStg = myhtmlStg + '<tr style="background-color: Orange;">';
			} else {
				myhtmlStg = myhtmlStg + '<tr style="background-color: Tomato;">';
			}
			totalRating = totalRating + Number.parseInt(ingredientValue[1]);
			totalIngredient = totalIngredient + 1; 
			console.log('element1 : '+ingredientValue);
			myhtmlStg = myhtmlStg + '<td>' +ingredientValue[0] +'</td>';
			myhtmlStg = myhtmlStg + '<td>' +Number.parseInt(ingredientValue[1]) +'</td>';
			myhtmlStg = myhtmlStg + '</tr>';
		}
	});
	myhtmlStg = myhtmlStg + mhhtmlfooter;
	OVERALL_RATING = Math.ceil((totalRating/totalIngredient)/2);
	switch (OVERALL_RATING) {
		case 1:
			IMG_URL = facecnst.ONE_START_IMG;
			IMG_DESC = facecnst.ONE_START_DESC;
			break;
		case 2:
			IMG_URL = facecnst.TWO_START_IMG;;
			IMG_DESC = facecnst.TWO_START_DESC;;
			break;
		case 3:
			IMG_URL = facecnst.THREE_START_IMG;;
			IMG_DESC = facecnst.THREE_START_DESC;;
			break;
		case 4:
			IMG_URL = facecnst.FOUR_START_IMG;;
			IMG_DESC = facecnst.FOUR_START_DESC;;
			break;
		case 5:
			IMG_URL = facecnst.FIVE_START_IMG;;
			IMG_DESC = facecnst.FIVE_START_DESC;;
			break;
		default:
			IMG_URL = facecnst.FIVE_START_IMG;;
			IMG_DESC = facecnst.FIVE_START_DESC;;
	}
	return myhtmlStg;
}


function convertJSONtoHTML(dataListstr){
	console.log('@@@ dataListstr : '+dataListstr);
	dataListstr = dataListstr.replace("```json","");
	dataListstr = dataListstr.replace("```","");
	console.log('@@@ dataListstr : '+dataListstr);
	let dataList=JSON.parse(dataListstr);
	console.log('@@@ dataList : '+dataList);
	let htmlTableFinal = '<table>';
	htmlTableFinal += createhtmlTable(dataList) + "</table>";
	console.log('@@@ Final html : '+htmlTableFinal);
	return htmlTableFinal;
}

function createhtmlTable(dataList){
	let allhtmlTable='';
	dataList.forEach(data => {
		let htmlTable='';
		let price=0;
		if(data["price"]!=undefined){
			price = data["price"];
		} else {
			price = data["Price"];
		}
		let imgURL = getStarImg(data["Rating"]);
		htmlTable = '<tr><td><h3>';
		htmlTable += data["productName"] + '</h3><a href="' +data["productURL"] + '"><img src="';
		htmlTable += data["imageURL"]+ '" alt="'+data["productName"]+'" style="width:50px;height:60px;"></a>';
		htmlTable += '<img align="center" src="'+imgURL+'" alt="' +data["productName"] +'">';
		htmlTable += '<h3>$'+price+'</h3></td></tr>';
		allhtmlTable += htmlTable;
	});
	console.log('@@@ inner html : '+allhtmlTable);
	return allhtmlTable;
}

function getStarImg(mystar){
	let mystarint = Math.trunc(Number(mystar))
	let MyIMG_URL;
	switch (mystarint) {
		case 1:
			MyIMG_URL = facecnst.ONE_START_IMG;
			break;
		case 2:
			MyIMG_URL = facecnst.TWO_START_IMG;
			break;
		case 3:
			MyIMG_URL = facecnst.THREE_START_IMG;
			break;
		case 4:
			MyIMG_URL = facecnst.FOUR_START_IMG;
			break;
		case 5:
			MyIMG_URL = facecnst.FIVE_START_IMG;
			break;
		default:
			MyIMG_URL = facecnst.FIVE_START_IMG;
	}
	return MyIMG_URL;
}
	

	