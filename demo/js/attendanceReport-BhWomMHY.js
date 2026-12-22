var e=`报表`,t=`{month} 考勤表`,n=`{count} 人`,r=`计入午餐补贴`,i={hint:`将鼠标移到单元格上可查看当天详情。`,title:`图例`},a={amount:`{kind}：{hours} 小时`,none:`无工作时数`,worked:`工作时数`,overtime:`加班：{parts} = 折算 {converted} 小时`,overtimePart:`{hours} 小时 × {rate}%（{type}）`},o=`已离职`,s=`考勤报表 {month}`,c={month:`月份`,department:`部门`,allDepartments:`所有部门`,people:`员工`,everyone:`所有需要打卡的人`,everyoneHint:`留空则包含所有需要打卡的人（如已选部门，则仅限这些部门及其下级部门），以及本月有打卡、休假或出差记录但已离职的人。Excel 文件只包含表中的人，并按显示顺序排列。`},l={number:`序号`,name:`姓名`,code:`工号`,lunch_days:`午餐补贴天数`},u={work:`出勤`,business_trip:`出差`,annual_leave:`年假`,special_leave:`特殊假`,unpaid_leave:`无薪假`,overtime:`加班`,payable:`计薪`,working:`工作天数`},d={hours:`小时`,days:`天数`,required:`规定`,actual:`实际`,ratio:`比率`,converted:`折算`},f={label:`显示单位`,hours:`小时`,days:`天`,both:`两者`},p={work_hours:`按 30 分钟整块计算`,work_days:`出勤小时 ÷ 8`,business_trip_days:`出差小时 ÷ 8`,business_trip_hours:`已批准出差
覆盖的班次小时`,annual_leave_days:`年假小时 ÷ 8`,annual_leave_hours:`已批准年假
覆盖的班次小时`,special_leave_days:`特殊假小时 ÷ 8`,special_leave_hours:`已批准特殊假
覆盖的班次小时`,unpaid_leave_days:`无薪假小时 ÷ 8`,unpaid_leave_hours:`已批准无薪假
覆盖的班次小时`,payable_hours:`出勤
+ 出差
+ 年假
+ 特殊假
+ 折算加班小时`,overtime_hours:`已批准、在班次结束后的加班，
按 30 分钟整块计算`,overtime_payable_hours:`每日加班小时之和
× 该日期类型的加班系数
（工作日历）`,payable_days:`计薪小时 ÷ 8`,required_days:`已分配班次小时 ÷ 8`,working_days:`出勤天数
+ 出差天数
+ 年假天数
+ 特殊假天数`,working_ratio:`工作天数
÷ 规定工作天数`,lunch_days:`上午和下午都有出勤的天数`},m={mon:`一`,tue:`二`,wed:`三`,thu:`四`,fri:`五`,sat:`六`,sun:`日`},h={title:`本月考勤表中没有人`,hint:`请选择其他月份，或在筛选中选择员工。`},g={loadFailed:`无法加载考勤报表。`,exportFailed:`无法导出 Excel 文件。`,tooManyPeople:`最多选择 {max} 人；留空则包含所有需要打卡的人。`},_=`考勤`,v=`报表类型`,y={routeTitle:e,title:t,peopleCount:n,lunchDay:r,legend:i,dayTip:a,leftCompany:o,export:`导出 Excel`,fileName:s,filters:c,columns:l,groups:u,units:d,unitMode:f,formulas:p,weekdays:m,empty:h,messages:g,tab:_,viewSwitch:v};export{l as columns,a as dayTip,y as default,h as empty,s as fileName,c as filters,p as formulas,u as groups,o as leftCompany,i as legend,r as lunchDay,g as messages,n as peopleCount,e as routeTitle,_ as tab,t as title,f as unitMode,d as units,v as viewSwitch,m as weekdays};