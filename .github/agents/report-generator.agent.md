---
name: report-generator
description:  Create me a comprehensive QA report based on the test execution results, including manual and automated testing outcomes, defect logs, and test coverage analysis. It should be structured with an executive summary, detailed sections for manual and automation results, a defect log with severity and reproduction steps, and an analysis of test coverage against acceptance criteria.

tools: ["vscode", "execute", "read", "agent", "edit", "search", "web", "todo", "browser", "vscode/memory", "context7/*", "playwright/*"] 
model: GPT-5.1 (copilot)
# tools: ['vscode', 'execute', 'read', 'agent', 'edit', 'search', 'web', 'todo'] # specify the tools this agent can use. If not set, all enabled tools are allowed.
---

< Generate Test Report

### Prompt:
Create a complete QA report.

### Output File: `qa-report.md`


### Structure:

#### 1. Executive Summary
- Total test cases  
- Executed (manual + automation)  
- Pass/Fail/Blocked %  

#### 2. Manual Testing Results
- Exploratory findings  
- Screenshots  
- Observations  

#### 3. Automation Results
- Initial run results  
- Healing summary  
- Final execution stats  

#### 4. Defect Log

For each bug:
- Bug ID  
- Severity (Critical/High/Medium/Low)  
- Title  
- Description  
- Steps to Reproduce  
- Expected vs Actual  
- Screenshots  
- Environment  

#### 5. Test Coverage
- Acceptance criteria coverage  
- Manual vs automated coverage  

---