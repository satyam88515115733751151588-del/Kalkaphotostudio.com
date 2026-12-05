// assets/cloudinary-photos.js
// Every studio photo in the Cloudinary account (cloud "oovmd9zi"), in upload order.
// Used by gallery.html. To add or remove a photo, add or delete one line here:
//   [public_id, version, format, width, height]
// (Cloudinary demo samples, the camera-gear shop shots and screenshots are deliberately not listed.)
(function () {
  var CLOUD = 'oovmd9zi';

  var PHOTOS = [
    ['n4qfhckmwgjmd4tlof2c', 1789071562, 'jpg', 3648, 5472],
    ['boqyjrsjtbpxaxowiz5d', 1789071564, 'jpg', 3648, 5472],
    ['qq14oytujo5hejpfnrbe', 1789071573, 'jpg', 4000, 6000],
    ['i5oqntbcrtihy6qnofhx', 1789071576, 'jpg', 4000, 6000],
    ['f4riiurklldgdjqoqfc1', 1789071579, 'jpg', 6000, 4000],
    ['t9fdxvdgcnexeyxhzhrb', 1789071582, 'jpg', 5472, 3648],
    ['qonqnxuw1jr20qpnzwkw', 1789071584, 'jpg', 5472, 3648],
    ['gbgly8kat7lipmoreup6', 1789071589, 'jpg', 5472, 3648],
    ['urtko2jn39g6yjcxbuna', 1789071591, 'jpg', 4000, 6000],
    ['ygvtmximcjtbpncebwog', 1789071594, 'jpg', 5472, 3648],
    ['mobvoanr3fnjtgatqo1w', 1789071595, 'jpg', 3648, 5472],
    ['bbkqoqcal8rvdo4x4zmz', 1789071596, 'jpg', 3648, 5472],
    ['cfop8ddbad4uwhjljwi3', 1789071598, 'jpg', 4000, 6000],
    ['itaotctrn2cfhbcpeuwg', 1789071601, 'jpg', 4000, 6000],
    ['tprwl1oqp2vaygn6q7de', 1789071608, 'jpg', 3648, 5472],
    ['zwvsrzfw1f2xbwgtcbf7', 1789071609, 'jpg', 3648, 5472],
    ['qtaxvdyc7ozncrhveqdv', 1789071611, 'jpg', 4000, 6000],
    ['hmjgditciehibrmmk6qi', 1789071613, 'jpg', 6000, 4000],
    ['gszpopq4bkwaoajsrd1q', 1789071614, 'jpg', 6000, 4000],
    ['du3wsavmhh256bytkdiq', 1789071616, 'jpg', 6000, 4000],
    ['cmuzcmjpdr1b2bksiv13', 1789071618, 'jpg', 6000, 4000],
    ['e6y9wxlvgk74mpr20tfw', 1789071619, 'jpg', 3648, 5472],
    ['dxhbvu4pxmveavpvqemd', 1789071619, 'jpg', 3648, 5472],
    ['hwjzdqdnv0ljkexp1vq2', 1789071620, 'jpg', 3648, 5472],
    ['my1bdwuf7w2cgyhr7jld', 1789071621, 'jpg', 3648, 5472],
    ['oif1oxqugtp7iov7jxff', 1789071623, 'png', 3648, 3306],
    ['ay2txumrgfynhekkkx8s', 1789071624, 'png', 2866, 1266],
    ['ix9bbof13qfjnq1y2u7t', 1789071625, 'png', 2866, 1266]
  ];

  // tx is a Cloudinary transformation string, e.g. 'f_auto,q_auto,c_limit,w_900'.
  // With no tx you get the untouched original (5-10 MB, so avoid on the page).
  function url(p, tx) {
    return 'https://res.cloudinary.com/' + CLOUD + '/image/upload/' + (tx ? tx + '/' : '') +
      'v' + p.v + '/' + p.id + '.' + p.ext;
  }

  window.kalkaCld = url;
  window.KALKA_PHOTOS = PHOTOS.map(function (r) {
    return { id: r[0], v: r[1], ext: r[2], w: r[3], h: r[4] };
  });
})();
