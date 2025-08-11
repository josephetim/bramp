import React, { useState } from 'react';
import {
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

interface Country {
  name: string;
  code: string;
  dial_code: string;
  flag: string;
}

const countries: Country[] = [
    { name: 'Afghanistan', dial_code: '+93', code: 'AF', flag: 'https://flagcdn.com/w20/af.png' },
    { name: 'Åland Islands', dial_code: '+358', code: 'AX', flag: 'https://flagcdn.com/w20/ax.png' },
    { name: 'Albania', dial_code: '+355', code: 'AL', flag: 'https://flagcdn.com/w20/al.png' },
    { name: 'Algeria', dial_code: '+213', code: 'DZ', flag: 'https://flagcdn.com/w20/dz.png' },
    { name: 'American Samoa', dial_code: '+1684', code: 'AS', flag: 'https://flagcdn.com/w20/as.png' },
    { name: 'Andorra', dial_code: '+376', code: 'AD', flag: 'https://flagcdn.com/w20/ad.png' },
    { name: 'Angola', dial_code: '+244', code: 'AO', flag: 'https://flagcdn.com/w20/ao.png' },
    { name: 'Anguilla', dial_code: '+1264', code: 'AI', flag: 'https://flagcdn.com/w20/ai.png' },
    { name: 'Antarctica', dial_code: '+672', code: 'AQ', flag: 'https://flagcdn.com/w20/aq.png' },
    { name: 'Antigua and Barbuda', dial_code: '+1268', code: 'AG', flag: 'https://flagcdn.com/w20/ag.png' },
    { name: 'Argentina', dial_code: '+54', code: 'AR', flag: 'https://flagcdn.com/w20/ar.png' },
    { name: 'Armenia', dial_code: '+374', code: 'AM', flag: 'https://flagcdn.com/w20/am.png' },
    { name: 'Aruba', dial_code: '+297', code: 'AW', flag: 'https://flagcdn.com/w20/aw.png' },
    { name: 'Australia', dial_code: '+61', code: 'AU', flag: 'https://flagcdn.com/w20/au.png' },
    { name: 'Austria', dial_code: '+43', code: 'AT', flag: 'https://flagcdn.com/w20/at.png' },
    { name: 'Azerbaijan', dial_code: '+994', code: 'AZ', flag: 'https://flagcdn.com/w20/az.png' },
    { name: 'Bahamas', dial_code: '+1242', code: 'BS', flag: 'https://flagcdn.com/w20/bs.png' },
    { name: 'Bahrain', dial_code: '+973', code: 'BH', flag: 'https://flagcdn.com/w20/bh.png' },
    { name: 'Bangladesh', dial_code: '+880', code: 'BD', flag: 'https://flagcdn.com/w20/bd.png' },
    { name: 'Barbados', dial_code: '+1246', code: 'BB', flag: 'https://flagcdn.com/w20/bb.png' },
    { name: 'Belarus', dial_code: '+375', code: 'BY', flag: 'https://flagcdn.com/w20/by.png' },
    { name: 'Belgium', dial_code: '+32', code: 'BE', flag: 'https://flagcdn.com/w20/be.png' },
    { name: 'Belize', dial_code: '+501', code: 'BZ', flag: 'https://flagcdn.com/w20/bz.png' },
    { name: 'Benin', dial_code: '+229', code: 'BJ', flag: 'https://flagcdn.com/w20/bj.png' },
    { name: 'Bermuda', dial_code: '+1441', code: 'BM', flag: 'https://flagcdn.com/w20/bm.png' },
    { name: 'Bhutan', dial_code: '+975', code: 'BT', flag: 'https://flagcdn.com/w20/bt.png' },
    { name: 'Bolivia', dial_code: '+591', code: 'BO', flag: 'https://flagcdn.com/w20/bo.png' },
    { name: 'Bosnia and Herzegovina', dial_code: '+387', code: 'BA', flag: 'https://flagcdn.com/w20/ba.png' },
    { name: 'Botswana', dial_code: '+267', code: 'BW', flag: 'https://flagcdn.com/w20/bw.png' },
    { name: 'Brazil', dial_code: '+55', code: 'BR', flag: 'https://flagcdn.com/w20/br.png' },
    { name: 'British Indian Ocean Territory', dial_code: '+246', code: 'IO', flag: 'https://flagcdn.com/w20/io.png' },
    { name: 'Brunei Darussalam', dial_code: '+673', code: 'BN', flag: 'https://flagcdn.com/w20/bn.png' },
    { name: 'Bulgaria', dial_code: '+359', code: 'BG', flag: 'https://flagcdn.com/w20/bg.png' },
    { name: 'Burkina Faso', dial_code: '+226', code: 'BF', flag: 'https://flagcdn.com/w20/bf.png' },
    { name: 'Burundi', dial_code: '+257', code: 'BI', flag: 'https://flagcdn.com/w20/bi.png' },
    { name: 'Cambodia', dial_code: '+855', code: 'KH', flag: 'https://flagcdn.com/w20/kh.png' },
    { name: 'Cameroon', dial_code: '+237', code: 'CM', flag: 'https://flagcdn.com/w20/cm.png' },
    { name: 'Canada', dial_code: '+1', code: 'CA', flag: 'https://flagcdn.com/w20/ca.png' },
    { name: 'Cape Verde', dial_code: '+238', code: 'CV', flag: 'https://flagcdn.com/w20/cv.png' },
    { name: 'Cayman Islands', dial_code: '+1345', code: 'KY', flag: 'https://flagcdn.com/w20/ky.png' },
    { name: 'Central African Republic', dial_code: '+236', code: 'CF', flag: 'https://flagcdn.com/w20/cf.png' },
    { name: 'Chad', dial_code: '+235', code: 'TD', flag: 'https://flagcdn.com/w20/td.png' },
    { name: 'Chile', dial_code: '+56', code: 'CL', flag: 'https://flagcdn.com/w20/cl.png' },
    { name: 'China', dial_code: '+86', code: 'CN', flag: 'https://flagcdn.com/w20/cn.png' },
    { name: 'Christmas Island', dial_code: '+61', code: 'CX', flag: 'https://flagcdn.com/w20/cx.png' },
    { name: 'Cocos (Keeling) Islands', dial_code: '+61', code: 'CC', flag: 'https://flagcdn.com/w20/cc.png' },
    { name: 'Colombia', dial_code: '+57', code: 'CO', flag: 'https://flagcdn.com/w20/co.png' },
    { name: 'Comoros', dial_code: '+269', code: 'KM', flag: 'https://flagcdn.com/w20/km.png' },
    { name: 'Congo', dial_code: '+242', code: 'CG', flag: 'https://flagcdn.com/w20/cg.png' },
    { name: 'Congo, Democratic Republic', dial_code: '+243', code: 'CD', flag: 'https://flagcdn.com/w20/cd.png' },
    { name: 'Cook Islands', dial_code: '+682', code: 'CK', flag: 'https://flagcdn.com/w20/ck.png' },
    { name: 'Costa Rica', dial_code: '+506', code: 'CR', flag: 'https://flagcdn.com/w20/cr.png' },
    { name: 'Cote d\'Ivoire', dial_code: '+225', code: 'CI', flag: 'https://flagcdn.com/w20/ci.png' },
    { name: 'Croatia', dial_code: '+385', code: 'HR', flag: 'https://flagcdn.com/w20/hr.png' },
    { name: 'Cuba', dial_code: '+53', code: 'CU', flag: 'https://flagcdn.com/w20/cu.png' },
    { name: 'Cyprus', dial_code: '+357', code: 'CY', flag: 'https://flagcdn.com/w20/cy.png' },
    { name: 'Czech Republic', dial_code: '+420', code: 'CZ', flag: 'https://flagcdn.com/w20/cz.png' },
    { name: 'Denmark', dial_code: '+45', code: 'DK', flag: 'https://flagcdn.com/w20/dk.png' },
    { name: 'Djibouti', dial_code: '+253', code: 'DJ', flag: 'https://flagcdn.com/w20/dj.png' },
    { name: 'Dominica', dial_code: '+1767', code: 'DM', flag: 'https://flagcdn.com/w20/dm.png' },
    { name: 'Dominican Republic', dial_code: '+1809', code: 'DO', flag: 'https://flagcdn.com/w20/do.png' },
    { name: 'Ecuador', dial_code: '+593', code: 'EC', flag: 'https://flagcdn.com/w20/ec.png' },
    { name: 'Egypt', dial_code: '+20', code: 'EG', flag: 'https://flagcdn.com/w20/eg.png' },
    { name: 'El Salvador', dial_code: '+503', code: 'SV', flag: 'https://flagcdn.com/w20/sv.png' },
    { name: 'Equatorial Guinea', dial_code: '+240', code: 'GQ', flag: 'https://flagcdn.com/w20/gq.png' },
    { name: 'Eritrea', dial_code: '+291', code: 'ER', flag: 'https://flagcdn.com/w20/er.png' },
    { name: 'Estonia', dial_code: '+372', code: 'EE', flag: 'https://flagcdn.com/w20/ee.png' },
    { name: 'Ethiopia', dial_code: '+251', code: 'ET', flag: 'https://flagcdn.com/w20/et.png' },
    { name: 'Falkland Islands', dial_code: '+500', code: 'FK', flag: 'https://flagcdn.com/w20/fk.png' },
    { name: 'Faroe Islands', dial_code: '+298', code: 'FO', flag: 'https://flagcdn.com/w20/fo.png' },
    { name: 'Fiji', dial_code: '+679', code: 'FJ', flag: 'https://flagcdn.com/w20/fj.png' },
    { name: 'Finland', dial_code: '+358', code: 'FI', flag: 'https://flagcdn.com/w20/fi.png' },
    { name: 'France', dial_code: '+33', code: 'FR', flag: 'https://flagcdn.com/w20/fr.png' },
    { name: 'French Guiana', dial_code: '+594', code: 'GF', flag: 'https://flagcdn.com/w20/gf.png' },
    { name: 'French Polynesia', dial_code: '+689', code: 'PF', flag: 'https://flagcdn.com/w20/pf.png' },
    { name: 'Gabon', dial_code: '+241', code: 'GA', flag: 'https://flagcdn.com/w20/ga.png' },
    { name: 'Gambia', dial_code: '+220', code: 'GM', flag: 'https://flagcdn.com/w20/gm.png' },
    { name: 'Georgia', dial_code: '+995', code: 'GE', flag: 'https://flagcdn.com/w20/ge.png' },
    { name: 'Germany', dial_code: '+49', code: 'DE', flag: 'https://flagcdn.com/w20/de.png' },
    { name: 'Ghana', dial_code: '+233', code: 'GH', flag: 'https://flagcdn.com/w20/gh.png' },
    { name: 'Gibraltar', dial_code: '+350', code: 'GI', flag: 'https://flagcdn.com/w20/gi.png' },
    { name: 'Greece', dial_code: '+30', code: 'GR', flag: 'https://flagcdn.com/w20/gr.png' },
    { name: 'Greenland', dial_code: '+299', code: 'GL', flag: 'https://flagcdn.com/w20/gl.png' },
    { name: 'Grenada', dial_code: '+1473', code: 'GD', flag: 'https://flagcdn.com/w20/gd.png' },
    { name: 'Guadeloupe', dial_code: '+590', code: 'GP', flag: 'https://flagcdn.com/w20/gp.png' },
    { name: 'Guam', dial_code: '+1671', code: 'GU', flag: 'https://flagcdn.com/w20/gu.png' },
    { name: 'Guatemala', dial_code: '+502', code: 'GT', flag: 'https://flagcdn.com/w20/gt.png' },
    { name: 'Guernsey', dial_code: '+44', code: 'GG', flag: 'https://flagcdn.com/w20/gg.png' },
    { name: 'Guinea', dial_code: '+224', code: 'GN', flag: 'https://flagcdn.com/w20/gn.png' },
    { name: 'Guinea-Bissau', dial_code: '+245', code: 'GW', flag: 'https://flagcdn.com/w20/gw.png' },
    { name: 'Guyana', dial_code: '+592', code: 'GY', flag: 'https://flagcdn.com/w20/gy.png' },
    { name: 'Haiti', dial_code: '+509', code: 'HT', flag: 'https://flagcdn.com/w20/ht.png' },
    { name: 'Holy See (Vatican City)', dial_code: '+379', code: 'VA', flag: 'https://flagcdn.com/w20/va.png' },
    { name: 'Honduras', dial_code: '+504', code: 'HN', flag: 'https://flagcdn.com/w20/hn.png' },
    { name: 'Hong Kong', dial_code: '+852', code: 'HK', flag: 'https://flagcdn.com/w20/hk.png' },
    { name: 'Hungary', dial_code: '+36', code: 'HU', flag: 'https://flagcdn.com/w20/hu.png' },
    { name: 'Iceland', dial_code: '+354', code: 'IS', flag: 'https://flagcdn.com/w20/is.png' },
    { name: 'India', dial_code: '+91', code: 'IN', flag: 'https://flagcdn.com/w20/in.png' },
    { name: 'Indonesia', dial_code: '+62', code: 'ID', flag: 'https://flagcdn.com/w20/id.png' },
    { name: 'Iran', dial_code: '+98', code: 'IR', flag: 'https://flagcdn.com/w20/ir.png' },
    { name: 'Iraq', dial_code: '+964', code: 'IQ', flag: 'https://flagcdn.com/w20/iq.png' },
    { name: 'Ireland', dial_code: '+353', code: 'IE', flag: 'https://flagcdn.com/w20/ie.png' },
    { name: 'Isle of Man', dial_code: '+44', code: 'IM', flag: 'https://flagcdn.com/w20/im.png' },
    { name: 'Israel', dial_code: '+972', code: 'IL', flag: 'https://flagcdn.com/w20/il.png' },
    { name: 'Italy', dial_code: '+39', code: 'IT', flag: 'https://flagcdn.com/w20/it.png' },
    { name: 'Jamaica', dial_code: '+1876', code: 'JM', flag: 'https://flagcdn.com/w20/jm.png' },
    { name: 'Japan', dial_code: '+81', code: 'JP', flag: 'https://flagcdn.com/w20/jp.png' },
    { name: 'Jersey', dial_code: '+44', code: 'JE', flag: 'https://flagcdn.com/w20/je.png' },
    { name: 'Jordan', dial_code: '+962', code: 'JO', flag: 'https://flagcdn.com/w20/jo.png' },
    { name: 'Kazakhstan', dial_code: '+7', code: 'KZ', flag: 'https://flagcdn.com/w20/kz.png' },
    { name: 'Kenya', dial_code: '+254', code: 'KE', flag: 'https://flagcdn.com/w20/ke.png' },
    { name: 'Kiribati', dial_code: '+686', code: 'KI', flag: 'https://flagcdn.com/w20/ki.png' },
    { name: 'Korea, Democratic People\'s Republic', dial_code: '+850', code: 'KP', flag: 'https://flagcdn.com/w20/kp.png' },
    { name: 'Korea, Republic of', dial_code: '+82', code: 'KR', flag: 'https://flagcdn.com/w20/kr.png' },
    { name: 'Kuwait', dial_code: '+965', code: 'KW', flag: 'https://flagcdn.com/w20/kw.png' },
    { name: 'Kyrgyzstan', dial_code: '+996', code: 'KG', flag: 'https://flagcdn.com/w20/kg.png' },
    { name: 'Laos', dial_code: '+856', code: 'LA', flag: 'https://flagcdn.com/w20/la.png' },
    { name: 'Latvia', dial_code: '+371', code: 'LV', flag: 'https://flagcdn.com/w20/lv.png' },
    { name: 'Lebanon', dial_code: '+961', code: 'LB', flag: 'https://flagcdn.com/w20/lb.png' },
    { name: 'Lesotho', dial_code: '+266', code: 'LS', flag: 'https://flagcdn.com/w20/ls.png' },
    { name: 'Liberia', dial_code: '+231', code: 'LR', flag: 'https://flagcdn.com/w20/lr.png' },
    { name: 'Libya', dial_code: '+218', code: 'LY', flag: 'https://flagcdn.com/w20/ly.png' },
    { name: 'Liechtenstein', dial_code: '+423', code: 'LI', flag: 'https://flagcdn.com/w20/li.png' },
    { name: 'Lithuania', dial_code: '+370', code: 'LT', flag: 'https://flagcdn.com/w20/lt.png' },
    { name: 'Luxembourg', dial_code: '+352', code: 'LU', flag: 'https://flagcdn.com/w20/lu.png' },
    { name: 'Macao', dial_code: '+853', code: 'MO', flag: 'https://flagcdn.com/w20/mo.png' },
    { name: 'Macedonia', dial_code: '+389', code: 'MK', flag: 'https://flagcdn.com/w20/mk.png' },
    { name: 'Madagascar', dial_code: '+261', code: 'MG', flag: 'https://flagcdn.com/w20/mg.png' },
    { name: 'Malawi', dial_code: '+265', code: 'MW', flag: 'https://flagcdn.com/w20/mw.png' },
    { name: 'Malaysia', dial_code: '+60', code: 'MY', flag: 'https://flagcdn.com/w20/my.png' },
    { name: 'Maldives', dial_code: '+960', code: 'MV', flag: 'https://flagcdn.com/w20/mv.png' },
    { name: 'Mali', dial_code: '+223', code: 'ML', flag: 'https://flagcdn.com/w20/ml.png' },
    { name: 'Malta', dial_code: '+356', code: 'MT', flag: 'https://flagcdn.com/w20/mt.png' },
    { name: 'Marshall Islands', dial_code: '+692', code: 'MH', flag: 'https://flagcdn.com/w20/mh.png' },
    { name: 'Martinique', dial_code: '+596', code: 'MQ', flag: 'https://flagcdn.com/w20/mq.png' },
    { name: 'Mauritania', dial_code: '+222', code: 'MR', flag: 'https://flagcdn.com/w20/mr.png' },
    { name: 'Mauritius', dial_code: '+230', code: 'MU', flag: 'https://flagcdn.com/w20/mu.png' },
    { name: 'Mayotte', dial_code: '+262', code: 'YT', flag: 'https://flagcdn.com/w20/yt.png' },
    { name: 'Mexico', dial_code: '+52', code: 'MX', flag: 'https://flagcdn.com/w20/mx.png' },
    { name: 'Micronesia', dial_code: '+691', code: 'FM', flag: 'https://flagcdn.com/w20/fm.png' },
    { name: 'Moldova', dial_code: '+373', code: 'MD', flag: 'https://flagcdn.com/w20/md.png' },
    { name: 'Monaco', dial_code: '+377', code: 'MC', flag: 'https://flagcdn.com/w20/mc.png' },
    { name: 'Mongolia', dial_code: '+976', code: 'MN', flag: 'https://flagcdn.com/w20/mn.png' },
    { name: 'Montenegro', dial_code: '+382', code: 'ME', flag: 'https://flagcdn.com/w20/me.png' },
    { name: 'Montserrat', dial_code: '+1664', code: 'MS', flag: 'https://flagcdn.com/w20/ms.png' },
    { name: 'Morocco', dial_code: '+212', code: 'MA', flag: 'https://flagcdn.com/w20/ma.png' },
    { name: 'Mozambique', dial_code: '+258', code: 'MZ', flag: 'https://flagcdn.com/w20/mz.png' },
    { name: 'Myanmar', dial_code: '+95', code: 'MM', flag: 'https://flagcdn.com/w20/mm.png' },
    { name: 'Namibia', dial_code: '+264', code: 'NA', flag: 'https://flagcdn.com/w20/na.png' },
    { name: 'Nauru', dial_code: '+674', code: 'NR', flag: 'https://flagcdn.com/w20/nr.png' },
    { name: 'Nepal', dial_code: '+977', code: 'NP', flag: 'https://flagcdn.com/w20/np.png' },
    { name: 'Netherlands', dial_code: '+31', code: 'NL', flag: 'https://flagcdn.com/w20/nl.png' },
    { name: 'New Caledonia', dial_code: '+687', code: 'NC', flag: 'https://flagcdn.com/w20/nc.png' },
    { name: 'New Zealand', dial_code: '+64', code: 'NZ', flag: 'https://flagcdn.com/w20/nz.png' },
    { name: 'Nicaragua', dial_code: '+505', code: 'NI', flag: 'https://flagcdn.com/w20/ni.png' },
    { name: 'Niger', dial_code: '+227', code: 'NE', flag: 'https://flagcdn.com/w20/ne.png' },
    { name: 'Nigeria', dial_code: '+234', code: 'NG', flag: 'https://flagcdn.com/w20/ng.png' },
    { name: 'Niue', dial_code: '+683', code: 'NU', flag: 'https://flagcdn.com/w20/nu.png' },
    { name: 'Norfolk Island', dial_code: '+672', code: 'NF', flag: 'https://flagcdn.com/w20/nf.png' },
    { name: 'Northern Mariana Islands', dial_code: '+1670', code: 'MP', flag: 'https://flagcdn.com/w20/mp.png' },
    { name: 'Norway', dial_code: '+47', code: 'NO', flag: 'https://flagcdn.com/w20/no.png' },
    { name: 'Oman', dial_code: '+968', code: 'OM', flag: 'https://flagcdn.com/w20/om.png' },
    { name: 'Pakistan', dial_code: '+92', code: 'PK', flag: 'https://flagcdn.com/w20/pk.png' },
    { name: 'Palau', dial_code: '+680', code: 'PW', flag: 'https://flagcdn.com/w20/pw.png' },
    { name: 'Palestinian Territory', dial_code: '+970', code: 'PS', flag: 'https://flagcdn.com/w20/ps.png' },
    { name: 'Panama', dial_code: '+507', code: 'PA', flag: 'https://flagcdn.com/w20/pa.png' },
    { name: 'Papua New Guinea', dial_code: '+675', code: 'PG', flag: 'https://flagcdn.com/w20/pg.png' },
    { name: 'Paraguay', dial_code: '+595', code: 'PY', flag: 'https://flagcdn.com/w20/py.png' },
    { name: 'Peru', dial_code: '+51', code: 'PE', flag: 'https://flagcdn.com/w20/pe.png' },
    { name: 'Philippines', dial_code: '+63', code: 'PH', flag: 'https://flagcdn.com/w20/ph.png' },
    { name: 'Pitcairn', dial_code: '+872', code: 'PN', flag: 'https://flagcdn.com/w20/pn.png' },
    { name: 'Poland', dial_code: '+48', code: 'PL', flag: 'https://flagcdn.com/w20/pl.png' },
    { name: 'Portugal', dial_code: '+351', code: 'PT', flag: 'https://flagcdn.com/w20/pt.png' },
    { name: 'Puerto Rico', dial_code: '+1787', code: 'PR', flag: 'https://flagcdn.com/w20/pr.png' },
    { name: 'Qatar', dial_code: '+974', code: 'QA', flag: 'https://flagcdn.com/w20/qa.png' },
    { name: 'Reunion', dial_code: '+262', code: 'RE', flag: 'https://flagcdn.com/w20/re.png' },
    { name: 'Romania', dial_code: '+40', code: 'RO', flag: 'https://flagcdn.com/w20/ro.png' },
    { name: 'Russian Federation', dial_code: '+7', code: 'RU', flag: 'https://flagcdn.com/w20/ru.png' },
    { name: 'Rwanda', dial_code: '+250', code: 'RW', flag: 'https://flagcdn.com/w20/rw.png' },
    { name: 'Saint Barthélemy', dial_code: '+590', code: 'BL', flag: 'https://flagcdn.com/w20/bl.png' },
    { name: 'Saint Helena', dial_code: '+290', code: 'SH', flag: 'https://flagcdn.com/w20/sh.png' },
    { name: 'Saint Kitts and Nevis', dial_code: '+1869', code: 'KN', flag: 'https://flagcdn.com/w20/kn.png' },
    { name: 'Saint Lucia', dial_code: '+1758', code: 'LC', flag: 'https://flagcdn.com/w20/lc.png' },
    { name: 'Saint Martin', dial_code: '+590', code: 'MF', flag: 'https://flagcdn.com/w20/mf.png' },
    { name: 'Saint Pierre and Miquelon', dial_code: '+508', code: 'PM', flag: 'https://flagcdn.com/w20/pm.png' },
    { name: 'Saint Vincent and the Grenadines', dial_code: '+1784', code: 'VC', flag: 'https://flagcdn.com/w20/vc.png' },
    { name: 'Samoa', dial_code: '+685', code: 'WS', flag: 'https://flagcdn.com/w20/ws.png' },
    { name: 'San Marino', dial_code: '+378', code: 'SM', flag: 'https://flagcdn.com/w20/sm.png' },
    { name: 'Sao Tome and Principe', dial_code: '+239', code: 'ST', flag: 'https://flagcdn.com/w20/st.png' },
    { name: 'Saudi Arabia', dial_code: '+966', code: 'SA', flag: 'https://flagcdn.com/w20/sa.png' },
    { name: 'Senegal', dial_code: '+221', code: 'SN', flag: 'https://flagcdn.com/w20/sn.png' },
    { name: 'Serbia', dial_code: '+381', code: 'RS', flag: 'https://flagcdn.com/w20/rs.png' },
    { name: 'Seychelles', dial_code: '+248', code: 'SC', flag: 'https://flagcdn.com/w20/sc.png' },
    { name: 'Sierra Leone', dial_code: '+232', code: 'SL', flag: 'https://flagcdn.com/w20/sl.png' },
    { name: 'Singapore', dial_code: '+65', code: 'SG', flag: 'https://flagcdn.com/w20/sg.png' },
    { name: 'Slovakia', dial_code: '+421', code: 'SK', flag: 'https://flagcdn.com/w20/sk.png' },
    { name: 'Slovenia', dial_code: '+386', code: 'SI', flag: 'https://flagcdn.com/w20/si.png' },
    { name: 'Solomon Islands', dial_code: '+677', code: 'SB', flag: 'https://flagcdn.com/w20/sb.png' },
    { name: 'Somalia', dial_code: '+252', code: 'SO', flag: 'https://flagcdn.com/w20/so.png' },
    { name: 'South Africa', dial_code: '+27', code: 'ZA', flag: 'https://flagcdn.com/w20/za.png' },
    { name: 'South Georgia and South Sandwich Islands', dial_code: '+500', code: 'GS', flag: 'https://flagcdn.com/w20/gs.png' },
    { name: 'Spain', dial_code: '+34', code: 'ES', flag: 'https://flagcdn.com/w20/es.png' },
    { name: 'Sri Lanka', dial_code: '+94', code: 'LK', flag: 'https://flagcdn.com/w20/lk.png' },
    { name: 'Sudan', dial_code: '+249', code: 'SD', flag: 'https://flagcdn.com/w20/sd.png' },
    { name: 'Suriname', dial_code: '+597', code: 'SR', flag: 'https://flagcdn.com/w20/sr.png' },
    { name: 'Svalbard and Jan Mayen', dial_code: '+47', code: 'SJ', flag: 'https://flagcdn.com/w20/sj.png' },
    { name: 'Swaziland', dial_code: '+268', code: 'SZ', flag: 'https://flagcdn.com/w20/sz.png' },
    { name: 'Sweden', dial_code: '+46', code: 'SE', flag: 'https://flagcdn.com/w20/se.png' },
    { name: 'Switzerland', dial_code: '+41', code: 'CH', flag: 'https://flagcdn.com/w20/ch.png' },
    { name: 'Syrian Arab Republic', dial_code: '+963', code: 'SY', flag: 'https://flagcdn.com/w20/sy.png' },
    { name: 'Taiwan', dial_code: '+886', code: 'TW', flag: 'https://flagcdn.com/w20/tw.png' },
    { name: 'Tajikistan', dial_code: '+992', code: 'TJ', flag: 'https://flagcdn.com/w20/tj.png' },
    { name: 'Tanzania', dial_code: '+255', code: 'TZ', flag: 'https://flagcdn.com/w20/tz.png' },
    { name: 'Thailand', dial_code: '+66', code: 'TH', flag: 'https://flagcdn.com/w20/th.png' },
    { name: 'Timor-Leste', dial_code: '+670', code: 'TL', flag: 'https://flagcdn.com/w20/tl.png' },
    { name: 'Togo', dial_code: '+228', code: 'TG', flag: 'https://flagcdn.com/w20/tg.png' },
    { name: 'Tokelau', dial_code: '+690', code: 'TK', flag: 'https://flagcdn.com/w20/tk.png' },
    { name: 'Tonga', dial_code: '+676', code: 'TO', flag: 'https://flagcdn.com/w20/to.png' },
    { name: 'Trinidad and Tobago', dial_code: '+1868', code: 'TT', flag: 'https://flagcdn.com/w20/tt.png' },
    { name: 'Tunisia', dial_code: '+216', code: 'TN', flag: 'https://flagcdn.com/w20/tn.png' },
    { name: 'Turkey', dial_code: '+90', code: 'TR', flag: 'https://flagcdn.com/w20/tr.png' },
    { name: 'Turkmenistan', dial_code: '+993', code: 'TM', flag: 'https://flagcdn.com/w20/tm.png' },
    { name: 'Turks and Caicos Islands', dial_code: '+1649', code: 'TC', flag: 'https://flagcdn.com/w20/tc.png' },
    { name: 'Tuvalu', dial_code: '+688', code: 'TV', flag: 'https://flagcdn.com/w20/tv.png' },
    { name: 'Uganda', dial_code: '+256', code: 'UG', flag: 'https://flagcdn.com/w20/ug.png' },
    { name: 'Ukraine', dial_code: '+380', code: 'UA', flag: 'https://flagcdn.com/w20/ua.png' },
    { name: 'United Arab Emirates', dial_code: '+971', code: 'AE', flag: 'https://flagcdn.com/w20/ae.png' },
    { name: 'United Kingdom', dial_code: '+44', code: 'GB', flag: 'https://flagcdn.com/w20/gb.png' },
    { name: 'United States', dial_code: '+1', code: 'US', flag: 'https://flagcdn.com/w20/us.png' },
    { name: 'United States Minor Outlying Islands', dial_code: '+1', code: 'UM', flag: 'https://flagcdn.com/w20/um.png' },
    { name: 'Uruguay', dial_code: '+598', code: 'UY', flag: 'https://flagcdn.com/w20/uy.png' },
    { name: 'Uzbekistan', dial_code: '+998', code: 'UZ', flag: 'https://flagcdn.com/w20/uz.png' },
    { name: 'Vanuatu', dial_code: '+678', code: 'VU', flag: 'https://flagcdn.com/w20/vu.png' },
    { name: 'Venezuela', dial_code: '+58', code: 'VE', flag: 'https://flagcdn.com/w20/ve.png' },
    { name: 'Viet Nam', dial_code: '+84', code: 'VN', flag: 'https://flagcdn.com/w20/vn.png' },
    { name: 'Virgin Islands, British', dial_code: '+1284', code: 'VG', flag: 'https://flagcdn.com/w20/vg.png' },
    { name: 'Virgin Islands, U.S.', dial_code: '+1340', code: 'VI', flag: 'https://flagcdn.com/w20/vi.png' },
    { name: 'Wallis and Futuna', dial_code: '+681', code: 'WF', flag: 'https://flagcdn.com/w20/wf.png' },
    { name: 'Western Sahara', dial_code: '+212', code: 'EH', flag: 'https://flagcdn.com/w20/eh.png' },
    { name: 'Yemen', dial_code: '+967', code: 'YE', flag: 'https://flagcdn.com/w20/ye.png' },
    { name: 'Zambia', dial_code: '+260', code: 'ZM', flag: 'https://flagcdn.com/w20/zm.png' },
    { name: 'Zimbabwe', dial_code: '+263', code: 'ZW', flag: 'https://flagcdn.com/w20/zw.png' },
  ];

  interface CountryPickerProps {
    onSelectCountry: (country: Country) => void;
  }
const CountryPicker: React.FC<CountryPickerProps> = ({onSelectCountry}) => {
  const [selectedCountry, setSelectedCountry] = useState<Country>(countries[156]);
  const [modalVisible, setModalVisible] = useState(false);
  const [search, setSearch] = useState('');

  const filteredCountries = countries.filter(country =>
    country.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Phone No</Text>

      <TouchableOpacity
        style={styles.selectorBox}
        onPress={() => setModalVisible(true)}>
        <View style={styles.flagWrapper}>
          <Image style={{width: 20, height: 15}} source={{uri:selectedCountry.flag}}/>
          <Text style={styles.dialCode}>{selectedCountry.dial_code}</Text>
        </View>
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TextInput
              placeholder="Search"
              value={search}
              onChangeText={setSearch}
              style={styles.searchInput}
              placeholderTextColor="#888"
            />

            <FlatList
              data={filteredCountries}
              keyExtractor={item => item.code}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.countryItem}
                  onPress={() => {
                    setSelectedCountry(item);
                    setModalVisible(false);
                    onSelectCountry(item)
                  }}>
                  <Image source={{ uri: item.flag }} style={styles.flag} />
                  <Text style={styles.countryText}>
                    {item.name} <Text style={styles.dial}>{item.dial_code}</Text>
                  </Text>
                </TouchableOpacity>
              )}
              style={styles.list}
              contentContainerStyle={{ paddingBottom: 10 }}
              showsVerticalScrollIndicator={false}
              scrollEnabled
              initialNumToRender={5}
              maxToRenderPerBatch={5}
              windowSize={5}
            />

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}>
              <Text style={{ color: '#fff' }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { width: 104, paddingTop: 8 },
  label: { color: '#04080B', fontSize: 12, marginBottom: 4, fontWeight: 'bold' },
  selectorBox: {
    height: 51,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderColor: '#007337',
    borderWidth: 0.5,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  flagWrapper: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  bar: { width: 6, height: 14, backgroundColor: 'green', marginHorizontal: 1 },
  dialCode: { fontSize: 16, fontWeight: '300', color: '#111' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    maxHeight: 400,
  },
  searchInput: {
    borderWidth: 0.5,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  flag: { width: 20, height: 15, marginRight: 8 },
  countryText: { fontSize: 14, color: '#111' },
  dial: { color: '#888' },
  list: { maxHeight: 220 },
  closeButton: {
    marginTop: 10,
    backgroundColor: '#222',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
});

export default CountryPicker;
