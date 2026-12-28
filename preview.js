const draft=parent!==window && parent.location.origin===location.origin && parent.readPreview?.()
if(!draft)location.replace('./admin.html')
const portfolioData=draft?.rows||[]
