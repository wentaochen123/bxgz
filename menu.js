/**
 * 冰雪公主（无锡）手机 H5 网页版 - 菜单配置文件
 *
 * 【老板如何修改菜单或替换实拍图】
 * 1. 修改价格/名称/备注：直接改下面对应商品的 name、price、unit、remark 即可。
 * 2. 替换商品实拍图：把图片放进 ./images/dishes/ 目录下（例如 bxgnjj.jpg），
 *    然后把对应商品的 image 字段改成 './images/dishes/bxgnjj.jpg'（也支持填网络图片 https://...）。
 *    留空时会自动显示对应系列的可爱默认图标。
 */

window.SHOP_INFO = {
  name: '冰雪公主（无锡）',
  account: 'dy: 冰雪公主（无锡）',
  subtitle: '手工创意食用冰 · 现点现做',
  avatar: './images/avatar.jpg',
  noticeTitle: '购前须知！！！',
  notices: [
    {
      text: '60元起买 干冰+15元 运费自理（或30个起买 包干冰 运费自理）二选一！！！',
      highlight: true
    },
    {
      text: '不接急单，下单后 2-3 天发货',
      highlight: false
    },
    {
      text: '★ 到货需及时签收！未及时签收导致冰融化概不负责！',
      highlight: true
    },
    {
      text: '体型较大较长的冰在运输途中容易断，完美主义者请谨慎购买',
      highlight: false
    }
  ],
  rules: {
    minAmount: 60,        // 规则A：满60元起买
    dryIceFee: 15,        // 规则A：干冰费15元
    freeDryIceCount: 30   // 规则B：满30个起买包干冰
  }
};

window.MENU_CATEGORIES = [
  {
    id: 'nuojiji',
    name: '糯叽叽系列',
    shortName: '糯叽叽',
    badge: '软糯拉丝',
    accentColor: '#FF8A65',
    bgColor: '#FFF3E0',
    icon: './images/cat-nuojiji.svg',
    items: [
      { id: 'njj_01', name: '百香果糯叽叽', price: 3, unit: '个', remark: '酸甜百香果风味，软糯口感', image: '' },
      { id: 'njj_02', name: '青汁糯叽叽', price: 3, unit: '个', remark: '清爽青汁风味，细腻软糯', image: '' },
      { id: 'njj_03', name: '糯叽叽夹层', price: 3, unit: '个', remark: '双层夹心口感，层次丰富', image: '' },
      { id: 'njj_04', name: '芒果糯叽叽', price: 3, unit: '个', remark: '香甜芒果味，人气推荐', image: '' },
      { id: 'njj_05', name: '大麻花糯叽叽', price: 12, unit: '个', remark: '大号麻花造型（体型较长，运输途中易断，介意慎拍）', image: '' },
      { id: 'njj_06', name: '大枫叶糯叽叽', price: 10, unit: '个', remark: '大号枫叶造型，颜值超高', image: '' },
      { id: 'njj_07', name: '大五角星糯叽叽', price: 10, unit: '个', remark: '大号五角星造型，分量足', image: '' },
      { id: 'njj_08', name: '大鱼尾糯叽叽', price: 20, unit: '个', remark: '超大美人鱼尾造型（体型较大易断，介意慎拍）', image: '' },
      { id: 'njj_09', name: '两面脆糯叽叽', price: 5, unit: '个', remark: '外脆里糯，双重口感体验', image: '' },
      { id: 'njj_10', name: '包子（碎碎冰随机口味）', price: 10, unit: '个', remark: '内含碎碎冰，随机口味发货', image: '' },
      { id: 'njj_11', name: '花生脆皮糯叽叽', price: 5, unit: '个', remark: '香脆花生脆皮包裹软糯内芯', image: '' },
      { id: 'njj_12', name: '太阳花糯叽叽', price: 20, unit: '个', remark: '精致大太阳花造型，20元/个', image: '' },
      { id: 'njj_13', name: '香芋糯叽叽', price: 3, unit: '个', remark: '绵密香芋味，清甜不腻', image: '' },
      { id: 'njj_14', name: '大板砖糯叽叽', price: 8, unit: '个', remark: '厚实大板砖造型，吃着过瘾', image: '' },
      { id: 'njj_15', name: '百香果毛巾卷', price: 15, unit: '个', remark: '百香果风味毛巾卷造型，层次满满', image: '' }
    ]
  },
  {
    id: 'paomo',
    name: '泡沫冰系列',
    shortName: '泡沫冰',
    badge: '绵密酥脆',
    accentColor: '#4FC3F7',
    bgColor: '#E1F5FE',
    icon: './images/cat-paomo.svg',
    items: [
      { id: 'pm_01', name: '苦荞泡沫（原味）', price: 2, unit: '个', remark: '经典苦荞原味，酥脆绵密', image: '' },
      { id: 'pm_02', name: '黑枸杞泡沫', price: 2.5, unit: '个', remark: '天然黑枸杞色泽，清香泡沫口感', image: '' },
      { id: 'pm_03', name: '可乐泡沫', price: 2.5, unit: '个', remark: '经典可乐风味，清爽畅快', image: '' },
      { id: 'pm_04', name: '百香果泡沫', price: 2.5, unit: '个', remark: '酸甜百香果，果香四溢', image: '' },
      { id: 'pm_05', name: '火龙果泡沫', price: 2.5, unit: '个', remark: '红心火龙果色泽，清爽微甜', image: '' },
      { id: 'pm_06', name: '大麻花榴莲泡沫', price: 15, unit: '个', remark: '浓郁榴莲风味大麻花（体型较长易断，介意慎拍）', image: '' },
      { id: 'pm_07', name: '榴莲泡沫', price: 5, unit: '个', remark: '榴莲控必选，浓郁绵密', image: '' },
      { id: 'pm_08', name: '大枫叶泡沫', price: 6, unit: '个', remark: '大号枫叶造型泡沫冰', image: '' },
      { id: 'pm_09', name: '大五角星泡沫', price: 6, unit: '个', remark: '大号五角星造型泡沫冰', image: '' },
      { id: 'pm_10', name: '大鱼尾泡沫', price: 12, unit: '个', remark: '大号鱼尾造型（体型较大易断，介意慎拍）', image: '' },
      { id: 'pm_11', name: '大麻花（原味）', price: 5, unit: '个', remark: '经典原味大麻花（体型较长易断，介意慎拍）', image: '' },
      { id: 'pm_12', name: '大麻花可乐', price: 6, unit: '个', remark: '可乐味大麻花（体型较长易断，介意慎拍）', image: '' },
      { id: 'pm_13', name: '大麻花芒果', price: 8, unit: '个', remark: '芒果味大麻花（体型较长易断，介意慎拍）', image: '' },
      { id: 'pm_14', name: '大麻花火龙果', price: 8, unit: '个', remark: '火龙果味大麻花（体型较长易断，介意慎拍）', image: '' },
      { id: 'pm_15', name: '两面脆泡沫', price: 3, unit: '个', remark: '两面薄脆夹泡沫，咯吱酥脆', image: '' },
      { id: 'pm_16', name: '黑枸杞两面脆泡沫', price: 3, unit: '个', remark: '黑枸杞风味两面脆泡沫', image: '' },
      { id: 'pm_17', name: '花生脆皮泡沫', price: 3, unit: '个', remark: '香脆花生外衣+绵密泡沫内芯', image: '' },
      { id: 'pm_18', name: '芒果泡沫', price: 2.5, unit: '个', remark: '清甜芒果味泡沫冰', image: '' },
      { id: 'pm_19', name: '大板砖泡沫（原味）', price: 3, unit: '个', remark: '厚实大板砖，经典原味', image: '' },
      { id: 'pm_20', name: '大板砖火龙果泡沫', price: 4, unit: '个', remark: '厚实大板砖，火龙果风味', image: '' },
      { id: 'pm_21', name: '大板砖芒果泡沫', price: 4, unit: '个', remark: '厚实大板砖，芒果风味', image: '' },
      { id: 'pm_22', name: '大板砖百香果泡沫', price: 4, unit: '个', remark: '厚实大板砖，百香果风味', image: '' },
      { id: 'pm_23', name: '脆皮泡沫', price: 5, unit: '个', remark: '香脆外皮包裹绵密泡沫', image: '' },
      { id: 'pm_24', name: '爱心脆皮泡沫', price: 5, unit: '个', remark: '可爱爱心造型脆皮泡沫', image: '' },
      { id: 'pm_25', name: '大兔子泡沫', price: 5, unit: '个', remark: '萌趣大兔子造型，拍照好看', image: '' },
      { id: 'pm_26', name: '蝴蝶泡沫', price: 4, unit: '个', remark: '精致蝴蝶造型泡沫冰', image: '' }
    ]
  },
  {
    id: 'huayang',
    name: '花样冰系列',
    shortName: '花样冰',
    badge: '创意特色',
    accentColor: '#F06292',
    bgColor: '#FCE4EC',
    icon: './images/cat-huayang.svg',
    items: [
      { id: 'hy_01', name: '南瓜酥', price: 10, unit: '个', remark: '创意南瓜造型，酥香口感', image: '' },
      { id: 'hy_02', name: '苦荞夹心酥', price: 20, unit: '盒', remark: '20元/盒，苦荞香脆夹心', image: '' },
      { id: 'hy_03', name: '火龙果夹心酥', price: 20, unit: '盒', remark: '20元/盒，火龙果风味夹心酥', image: '' },
      { id: 'hy_04', name: '大乱炖', price: 15, unit: '盒', remark: '15元/盒，多种花样冰混装一次尝遍', image: '' },
      { id: 'hy_05', name: '原味苦荞薄片', price: 20, unit: '袋', remark: '20元/袋，薄脆爽口', image: '' },
      { id: 'hy_06', name: '苦荞油条酥', price: 10, unit: '个', remark: '创意油条造型，嘎嘣脆', image: '' },
      { id: 'hy_07', name: '苦荞特浓硬冰', price: 20, unit: '袋', remark: '20元/袋，浓香苦荞，硬脆耐嚼', image: '' }
    ]
  }
];
