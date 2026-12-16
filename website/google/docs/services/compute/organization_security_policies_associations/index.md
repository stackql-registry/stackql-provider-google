--- 
title: organization_security_policies_associations
hide_title: false
hide_table_of_contents: false
keywords:
  - organization_security_policies_associations
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the organization_security_policies_associations resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>organization_security_policies_associations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="organization_security_policies_associations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.organization_security_policies_associations" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list_associations"
    values={[
        { label: 'list_associations', value: 'list_associations' }
    ]}
>
<TabItem value="list_associations">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="associations" /></td>
    <td><code>array</code></td>
    <td>A list of associations.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of securityPolicy associations. Alwayscompute#organizationSecurityPoliciesListAssociations for lists of securityPolicy associations. (default: compute#organizationSecurityPoliciesListAssociationsResponse)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#list_associations"><CopyableCode code="list_associations" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-target_resource"><code>target_resource</code></a></td>
    <td>Lists associations of a specified target, i.e., organization or folder.<br /><br />Use this API to read Cloud Armor policies. Previously, alpha and beta<br />versions of this API were used to read firewall policies. This usage is<br />now disabled for most organizations. Use firewallPolicies.listAssociations<br />instead.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-target_resource">
    <td><CopyableCode code="target_resource" /></td>
    <td><code>string</code></td>
    <td> (wire: targetResource)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list_associations"
    values={[
        { label: 'list_associations', value: 'list_associations' }
    ]}
>
<TabItem value="list_associations">

Lists associations of a specified target, i.e., organization or folder.<br /><br />Use this API to read Cloud Armor policies. Previously, alpha and beta<br />versions of this API were used to read firewall policies. This usage is<br />now disabled for most organizations. Use firewallPolicies.listAssociations<br />instead.

```sql
SELECT
associations,
kind
FROM google.compute.organization_security_policies_associations
WHERE target_resource = '{{ target_resource }}'
;
```
</TabItem>
</Tabs>
