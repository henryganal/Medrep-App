function doGet() {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setTitle('Sales Operations Portal');
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}