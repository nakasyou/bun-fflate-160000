import { zip, zipSync } from 'fflate'

zipSync({
  hello: new Uint8Array(160000)
}) // no error

zip({
  hello: new Uint8Array(159999)
}, (err, data) => {
  if (err) {
    console.error(err)
    return
  } else [
    console.log('zipped data length:', data.length)
  ]
}) // no error

zip({
  hello: new Uint8Array(160000)
}, (err, data) => {
  if (err) {
    console.error(err)
    return
  } else [
    console.log('zipped data length:', data.length)
  ]
}) // fails: undefined is not an object (evaluating 'dat.length')
