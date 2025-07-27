import React from 'react';
import { Select } from 'antd';
import './Sea.css'
import { useState } from 'react';

const { Option } = Select;

const departments = [
  'Marketing', 'Frontend Developer', 'Backend Developer',
  'Full Stack Developer', 'Mobile App Developer', 'Game Developer',
  'Data Scientist', 'Machine Learning Engineer', 'Data Analyst',
  'Cybersecurity Analyst', 'Ethical Hacker', 'Cloud Engineer',
  'DevOps Engineer', 'Product Manager', 'UI/UX Designer',
  'Blockchain Developer', 'AR/VR Developer', 'Technical Marketer',
  'Tech Support Engineer', 'IT Consultant'
];

const Search = ({ searchs, setsearchs }) => {
  
  return (
    <div className="w-[470px] ml-3 mt-4">
      <Select
        showSearch
        placeholder="Select Department"
        value={searchs === '' ? undefined : searchs}
        onChange={(value) => setsearchs(value ?? '')}
        allowClear
        className="app-select w-full rounded border border-black "
        filterOption={(input, option) =>
          option?.children.toLowerCase().includes(input.toLowerCase())
        }
      >
        {departments.map((dept) => (
          <Option key={dept} value={dept}>{dept}</Option>
        ))}
      </Select>
    </div>
  );
};

export default Search;
