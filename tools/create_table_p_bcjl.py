import basePath

from common.base  import post_mysql

sql = '''
CREATE TABLE IF NOT EXISTS `p_bcjl` (
    `p_zyh` VARCHAR(20) NOT NULL COMMENT '住院号',
    `p_date` DATE NOT NULL COMMENT '日期',
    `p_time` TIME DEFAULT NULL COMMENT '时间',
    `p_bc` TEXT COMMENT '病程',
    PRIMARY KEY (`p_zyh`,`p_date`)  -- 核心限制
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

'''

post_mysql(sql)
