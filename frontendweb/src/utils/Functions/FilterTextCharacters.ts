

//GB, This function (removeHtmlAndJs) take in parameter a text and remove all the HTML AND JS character inside if there is 
//FR, Cette fonction (removeHtmlAndJs) prend en paramètre un texte et supprime tous les caractères HTML ET JS à l'intérieur s'il y en a. 


function removeHtmlAndJsFromString(str: string) {
  return str
    // Remove script/style tags and content
    .replace(/<script.*?>.*?<\/script>/gis, '')
    .replace(/<style.*?>.*?<\/style>/gis, '')
    // Remove event handlers like onclick, onerror, etc.
    .replace(/\son\w+=".*?"/g, '')
    .replace(/\son\w+='.*?'/g, '')
    // Remove all other HTML tags
    .replace(/<\/?[^>]+(>|$)/g, '');
}


export { removeHtmlAndJsFromString  }

